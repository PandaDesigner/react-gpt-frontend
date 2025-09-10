import gptIcon from "@/assets/chat-gpt.webp";
import ReactMarkdown from "react-markdown";

interface Props {
    text?: string;
}

export default function GptMessage({ text = 'GptMessage' }: Props) {
    return (
        <div className="col-start-1 col-end-8 p-3 rounded-lg">
            <div className="flex flex-row items-start">
                <div className="flex items-center justify-center h-10 w-10 rounded-full bg-gradient-to-r from-green-400 to-green-600 flex-shrink-0 overflow-hidden">
                    {gptIcon ? <img
                        src={gptIcon}
                        className="object-cover w-full h-full"
                        alt="GPT Icon"
                        onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.style.display = 'none';
                            target.parentElement!.innerHTML = 'G';
                        }}
                    />
                        : <div className="text-white font-bold">G</div>}
                </div>
                <div className="relative ml-3 text-sm bg-gray-800 pt-3 pb-2 px-4 shadow rounded-xl">
                    <ReactMarkdown>
                        {text}
                    </ReactMarkdown>
                </div>
            </div>
        </div>
    )
}
