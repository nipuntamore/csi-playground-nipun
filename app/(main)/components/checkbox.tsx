
"use client";

interface FilterCheckboxGroupProps {
    title: string;
    options: string[];
    selectedValues: string[];
    onToggle: (value: string) => void;
}

export default function FilterCheckboxGroup({
    title,
    options,
    selectedValues,
    onToggle,
}: FilterCheckboxGroupProps) {
    return (
        <div className="mb-6 w-full">
            <h3 className="mb-3 mt-5 text-left text-sm font-semibold tracking-wider text-foreground">
                {title}
            </h3>

            <div className="flex flex-col gap-3">
                {options.map((option) => {
                    const isChecked = selectedValues.includes(option);

                    return (
                        <label
                            key={option}
                            className="flex w-full cursor-pointer items-center gap-3 text-left text-sm text-foreground/80 transition-colors hover:text-foreground"
                        >
                            <input
                                type="checkbox"
                                checked={isChecked}
                                onChange={() => onToggle(option)}
                                className="h-4 w-4 shrink-0 cursor-pointer rounded accent-[#48BAA7] focus:ring-2 focus:ring-[#48BAA7]"
                            />

                            <span className="leading-5">
                                {option}
                            </span>
                        </label>
                    );
                })}
            </div>
        </div>
    );
}
