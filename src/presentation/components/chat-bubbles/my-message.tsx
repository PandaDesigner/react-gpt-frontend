import ReactMarkdown from "react-markdown";

interface Props {
    text?: string;
}

export default function MyMessage({ text = 'MyMessage' }: Props) {
    return (
        <div className="col-start-6 col-end-13 p-3 rounded-lg">
            <div className="flex items-start justify-start flex-row-reverse">
                <div className="flex items-center justify-center h-10 w-10 rounded-full bg-gradient-to-r from-blue-400 to-blue-400 flex-shrink-0">
                    <div className="text-white font-bold text-sm">U</div>
                </div>
                <div className="relative mr-3 text-sm bg-blue-600 text-white pt-3 pb-2 px-4 shadow rounded-xl">
                    <ReactMarkdown>
                        {text}
                    </ReactMarkdown>
                </div>
            </div>
        </div>
    );
}