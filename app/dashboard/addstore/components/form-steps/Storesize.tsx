"use client";

import Heading from "@/app/dashboard/components/heading";


interface PriceInputProps {
  StoreSize: string;
  setStoreSize: (value: string) => void;
}

const StoreSizeInput = ({ StoreSize, setStoreSize }: PriceInputProps) => {
  return (
    <div className="flex flex-col w-full items-center space-y-8 py-10">
     <Heading
  title="Store Size (sq. ft.)"
  description="Enter the total area of your store in square feet."
  className="text-center"
/>

      {/* Price Input */}
      <div className="relative flex items-center">
        <span className="text-5xl font-semibold mr-1">₹</span>
        <input
          type="number"
          inputMode="numeric"
          min={2}
          placeholder="0"
          value={StoreSize}
          onChange={(e) => setStoreSize(e.target.value)}
          className="
            no-spinner
            w-[200px]
            text-6xl
            font-semibold
            text-center
            bg-transparent
            outline-none
            border-none
            focus:ring-0
          "
        />
      </div>

      {Number(StoreSize) <= 0 && (
        <p className="text-sm text-red-500">Please enter a valid price</p>
      )}

  
    </div>
  );
};

export default StoreSizeInput;
