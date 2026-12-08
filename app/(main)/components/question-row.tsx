"use client"
import Link from "next/link"

export function QuestionRow(){
    return(
        <main>
            <div className="border-b rounded-2xl flex items-center justify-between gap-12 px-3">
                <div className="flex items-center gap-3">
                    <h2 className="p-5">question data to be inserted here as i don't have data this is the sample written in this space</h2>
                    <p className="bg-background text-foreground border rounded-2xl p-1 px-2 rounded-3xl">topic</p>
                </div>
                <div className="flex gap-3 items-center">
                    <p className="border rounded-3xl p-1 px-2 border-[red] bg-[#ff0000]/20 ">difficulty</p>
                    <Link href={"Question.tsx"} className="bg-[#48BAA7] rounded-3xl p-2 px-3">Solve</Link>
                </div>

                
            </div>
            
        </main>
        
    )
}