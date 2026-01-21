import Image from "next/image";
import { Kumbh_Sans } from 'next/font/google';

const kumbSansFont = Kumbh_Sans({
    subsets: ["latin"],
})

type QuestionProps = {
    question: string,
    answer: string,
    isOpen: boolean,
    onToggle: () => void
}

const Question = ({ question, answer, isOpen, onToggle }: QuestionProps) => {
  return (
    <div>
        <div>
            <h1 className="">{question}</h1>               
         <Image src="/arrow.svg" alt="file" width={8} height={4} className={`cursor-pointer ${isOpen ? 'rotate-180' : ''} h-auto w-auto`} />
        </div>

        
    </div>
  )
}

export default Question