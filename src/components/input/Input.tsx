import clsx from "clsx";
import { InputHTMLAttributes } from "react";
import {
  useController,
  UseControllerProps,
  FieldValues,
} from "react-hook-form";
import { formatNumberWithCommas, stripCommas } from "@/utils/numberFormatting";

interface ITextField extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  disabled?: boolean;
  variant?: "short" | "medium" | "long" | "big";
  smplaceholder?: boolean;
  forminput?: boolean;
  halfwidth?: boolean;
  auth?: boolean;
  isAmount?: boolean;
  error?: boolean;
  errorMessage?: string;
}

export const RoundedTextField = <TFieldValues extends FieldValues>({
  label,
  variant = "long",
  smplaceholder,
  forminput,
  halfwidth,
  auth,
  isAmount,
  error = false,
  errorMessage = "",
  control,
  name,
  rules,
  defaultValue,
  shouldUnregister,
  ...props
}: UseControllerProps<TFieldValues> & ITextField) => {
  const { field, fieldState } = useController<TFieldValues>({
    control,
    name,
    rules,
    defaultValue,
    shouldUnregister,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;

    if (isAmount) {
      // Remove commas for state
      value = stripCommas(value);
      // Allow only valid number characters
      if (value !== "" && isNaN(Number(value)) && value !== ".") {
        return;
      }
    }

    // Update form state
    field.onChange(value);

    // Call external onChange if provided
    if (props.onChange) {
      const syntheticEvent = {
        ...e,
        target: {
          ...e.target,
          value: value,
          name: name,
        },
      } as React.ChangeEvent<HTMLInputElement>;
      props.onChange(syntheticEvent);
    }
  };

  const displayValue = isAmount
    ? formatNumberWithCommas(field.value)
    : field.value || "";

  return (
    <span
      className={clsx("pb-3", {
        "": variant === "long",
        "w-[282px]": variant === "medium",
        "w-[111px] md:w-[172px]": variant === "short",
        "pb-0 p-0 mb-0": variant === "big",
      })}
    >
      {/* Label */}
      <label
        className="block text-sm font-medium mb-[6px] text-gray-700"
        style={{
          ...(forminput && { fontSize: "12px" }),
          fontSize: variant === "big" ? "12px" : "",
          fontWeight: variant === "big" ? "300" : "",
          lineHeight: variant === "big" ? "11.48px" : "",
          marginBottom: "12px",
        }}
      >
        {label}
      </label>

      {/* Input Field Area */}
      <div className="relative w-full">
        <input
          {...field}
          {...props}
          value={displayValue}
          onChange={handleChange}
          onClick={(e) => {
            if (props.type === "date") {
              (e.target as HTMLInputElement).showPicker?.();
            }
          }}
          className={clsx(
            "block smplaceholder:font-[5.77px] w-full rounded-full bg-white appearance-none focus:outline-none py-2 px-4 text-gray-700 placeholder-gray-400 disabled:opacity-75 disabled:cursor-not-allowed",
            {
              "border border-[#DA1E28]": fieldState.invalid,
              "h-[47px] placeholder-big pt-3 pb-3": variant === "big",
            }
          )}
          placeholder={props.placeholder || "Enter value"}
          style={{
            ...(smplaceholder && { fontSize: "5.77px" }),
            ...(forminput && { height: "47px" }),
            ...(halfwidth && { display: "inline-block" }),
            maxWidth: variant === "big" ? "380px" : "",
            width: "100%",
            ...(auth && { width: "375px" }),
          }}
        />
      </div>

      {/* Error Message */}
      {(fieldState.error?.message || (error && errorMessage)) && (
        <span
          className={clsx("text-sm mt-[6px]", {
            "text-[#DA1E28]": error || fieldState.invalid,
          })}
        >
          {fieldState.error?.message || errorMessage}
        </span>
      )}
    </span>
  );
};
