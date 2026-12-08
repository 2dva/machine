import { useSelector } from 'react-redux';
import { BoxItem } from '../BoxItem'
import { selectAllMatters } from '../../state/slices';

export const Matters = ({ listId }: { listId: string }) => {
  const matters = useSelector(selectAllMatters);

  return (
    <>
      {matters.map((data) => (
        <BoxItem key={data.id} data={data}></BoxItem>
      ))}
    </>
  )
}
