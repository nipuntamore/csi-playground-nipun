"use client";

interface FilterCheckboxGroupProps{
    title:string;
    options: string[];
    selectedValues: string[];
    onToggle:(value:string) => void;
}

export default function FilterCheckboxGroup({
    title,
    options,
    selectedValues,
    onToggle,

}: FilterCheckboxGroupProps){
    return(
        <div className="mb-6">
            <h3 className="mb-2 mt-5 text-sm font-semibold tracking-wider text-white-700">{title}</h3>
            <div className="flex flex-col space-y-2">
                {options.map((option)=>{
                    const isChecked = selectedValues.includes(option);
                    return(
                        <label key={option} className="flex cursor-pointer items-center space-x-2 text-sm text-white-600 ">
                            <input
                                type="checkbox"
                                checked={isChecked}
                                onChange={()=>onToggle(option)}
                                className="h-4 w-4 rounded border-gray-300 text-[#48BAA7] focus:ring-[#48BAA7]"
                            />
                            <span>{option}</span>
                        </label>
                    )
                })}
            </div>            
        </div>
    );
}