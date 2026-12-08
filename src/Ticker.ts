// Стандартная целевая частота кадров (60 FPS -> ~16.66 мс на кадр)
const TARGET_FPMS = 0.06;

interface TickerListener {
    fn: (ticker: Ticker) => void;
    context: any;
    priority: number;
    once: boolean;
}

export class Ticker {
    // Множитель времени (1.0 = нормальная скорость, 0.5 = замедление в 2 раза)
    public speed: number = 1;
    // Нормализованная дельта (1.0 при 60 FPS, 2.0 при 30 FPS)
    public deltaTime: number = 1;
    // Реальное время, прошедшее с прошлого кадра (в миллисекундах)
    public deltaMS: number = 1 / TARGET_FPMS;
    // Общее время работы тикера (в миллисекундах)
    public elapsedMS: number = 1 / TARGET_FPMS;
    // Временная метка последнего кадра
    public lastTime: number = -1;
    // Флаг активности
    public started: boolean = false;

    private _listeners: TickerListener[] = [];
    private _requestId: number | null = null;
    private _minElapsedMS: number = 0; // Для ограничения maxFPS
    private _maxElapsedMS: number = 100; // Защита от огромных скачков (например, при сворачивании вкладки)

    // Геттер и сеттер для ограничения максимального FPS
    public get maxFPS(): number {
        return this._minElapsedMS ? Math.round(1000 / this._minElapsedMS) : 0;
    }

    public set maxFPS(fps: number) {
        this._minElapsedMS = fps > 0 ? 1000 / fps : 0;
    }

    // Добавление обработчика
    public add(fn: (ticker: Ticker) => void, context: any = null, priority: number = 0): this {
        this._addListener({ fn, context, priority, once: false });
        return this;
    }

    // Добавление одноразового обработчика
    public addOnce(fn: (ticker: Ticker) => void, context: any = null, priority: number = 0): this {
        this._addListener({ fn, context, priority, once: true });
        return this;
    }

    // Удаление обработчика
    public remove(fn: (ticker: Ticker) => void, context: any = null): this {
        this._listeners = this._listeners.filter(
            (listener) => listener.fn !== fn || listener.context !== context
        );
        return this;
    }

    // Запуск цикла
    public start(): void {
        if (this.started) return;
        this.started = true;
        this.lastTime = performance.now();
        this._requestId = requestAnimationFrame(this._tick);
    }

    // Остановка цикла
    public stop(): void {
        if (!this.started) return;
        this.started = false;
        if (this._requestId !== null) {
            cancelAnimationFrame(this._requestId);
            this._requestId = null;
        }
    }

    // Основной метод обновления, вызываемый каждый кадр
    public update(currentTime: number = performance.now()): void {
        let elapsedMS = currentTime - this.lastTime;

        // Если установлен maxFPS и прошло недостаточно времени — пропускаем кадр
        if (this._minElapsedMS && elapsedMS < this._minElapsedMS) {
            return;
        }

        this.lastTime = currentTime;

        // Ограничиваем максимальную дельту (чтобы физика не ломалась после долгой паузы)
        if (elapsedMS > this._maxElapsedMS) {
            elapsedMS = this._maxElapsedMS;
        }

        this.elapsedMS = elapsedMS;
        this.deltaMS = elapsedMS * this.speed;
        // В PixiJS deltaTime безразмерный: 1 = 1 кадр при 60 FPS
        this.deltaTime = this.deltaMS * TARGET_FPMS;

        // Копируем массив на случай, если внутри коллбэка добавят/удалят слушателей
        const listeners = [...this._listeners];

        for (const listener of listeners) {
            listener.fn.call(listener.context, this);
            if (listener.once) {
                this.remove(listener.fn, listener.context);
            }
        }
    }

    private _tick = (time: number): void => {
        if (!this.started) return;
        this.update(time);
        // Проверяем еще раз, так как тикер могли остановить внутри update()
        if (this.started) {
            this._requestId = requestAnimationFrame(this._tick);
        }
    };

    private _addListener(newListener: TickerListener): void {
        this._listeners.push(newListener);
        // Сортируем по убыванию приоритета (чем выше число, тем раньше выполнится)
        this._listeners.sort((a, b) => b.priority - a.priority);
    }
}
