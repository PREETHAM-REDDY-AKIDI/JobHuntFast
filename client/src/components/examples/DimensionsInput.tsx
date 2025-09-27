import DimensionsInput from '../DimensionsInput';

export default function DimensionsInputExample() {
  return (
    <DimensionsInput
      onSubmit={(data) => console.log('Dimensions submitted:', data)}
    />
  );
}