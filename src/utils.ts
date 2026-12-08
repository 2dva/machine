
export const formatNumber2dec = (n: number) => (Math.round(n * 100) / 100).toFixed(2)

export const calcProgressAmount = (amount: number, amountMax: number, rate: number, updated: number) => {
  const timePassed = (Date.now() - updated) / 1000
  let currentAmount = amount + rate * timePassed
//   console.log(timePassed, rate, currentAmount);
  
  if (currentAmount < 0) currentAmount = 0
  if (currentAmount > amountMax) currentAmount = amountMax
  return currentAmount
}
