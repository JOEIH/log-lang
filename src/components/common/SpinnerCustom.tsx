import { Spinner } from '../ui/spinner';

export function SpinnerCustom() {
  return (
    <div className="absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-4">
      <Spinner className="size-10" />
    </div>
  );
}
