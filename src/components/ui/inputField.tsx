import React from "react";

// 分离基础 props 与 input/textarea 特定 props，避免接口同时继承导致冲突
type InputProps = React.InputHTMLAttributes<HTMLInputElement>;
type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement>;

interface BaseProps {
    label: string;
    large?: boolean;
    error?: string;
    className?: string;
}

// 支持传入 input 或 textarea 的属性（运行时根据 large 决定）
type InputFieldProps = BaseProps & (InputProps | TextareaProps);

export default function InputField({
    label,
    error,
    large,
    className,
    ...props
}: InputFieldProps) {
    return (
        <div className="flex flex-col gap-1 w-full">
            {/* Label */}
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                {label}
            </label>

            {/* Input Area */}
            {large ? (
                <textarea
                    rows={3} // 显示并可输入 3 行
                    className={`
          border outline-none transition-all w-full
          bg-white dark:bg-gray-800 
          text-gray-900 dark:text-white
          placeholder-gray-400

          ${/* Large: padding, font-size, rounded, fixed 3-line height */ ""}
          px-6 py-4 text-lg rounded-xl resize-none

          ${/* Error Styling */ ""}
          ${error
                            ? "border-red-500 focus:ring-2 focus:ring-red-200"
                            : "border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        }

          ${className || ""} 
        `}
                    {...(props as TextareaProps)}
                />
            ) : (
                <input
                    className={`
          border outline-none transition-all w-full
          bg-white dark:bg-gray-800 
          text-gray-900 dark:text-white
          placeholder-gray-400
          
          ${/* Default small input */ ""}
          px-4 py-2 text-base rounded-lg

          ${/* Error Styling */ ""}
          ${error
                            ? "border-red-500 focus:ring-2 focus:ring-red-200"
                            : "border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        }
          
          ${className || ""} 
        `}
                    {...(props as InputProps)}
                />
            )}

            {/* Error Message */}
            {error && (
                <span className="text-xs text-red-500 animate-pulse">
                    {error}
                </span>
            )}
        </div>
    );
}

