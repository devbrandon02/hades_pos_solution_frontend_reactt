import { FC } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useField } from "formik";

interface SubdomainInputProps {
  name: string;
}

const SubdomainInput: FC<SubdomainInputProps> = ({ name }) => {
  const [field, meta] = useField(name);

  return (
    <div className="grid gap-3">
      <Label htmlFor={name}>Tu espacio en Hades-Tech</Label>
      <div className="flex">
        <Input
          id={name}
          type="text"
          {...field}
          placeholder="miespacio"
          className="rounded-r-none"
        />
        <span className="inline-flex items-center px-3 border border-l-0 border-gray-300 rounded-r-md bg-gray-100 text-gray-500">
          .hadestech.cloud
        </span>
      </div>
      {meta.touched && meta.error ? (
        <div className="text-red-600 text-sm">{meta.error}</div>
      ) : null}
    </div>
  );
};

export default SubdomainInput;
