import OccasionSelector from '../OccasionSelector';

export default function OccasionSelectorExample() {
  return (
    <OccasionSelector
      onOccasionSelect={(occasion) => console.log('Selected occasion:', occasion)}
    />
  );
}