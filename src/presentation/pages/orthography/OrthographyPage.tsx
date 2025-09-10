import { GptMessage, MyMessage } from '@/presentation';

export default function OrthographyPage() {
    return (
        <div className='chat-container'>
            <div className='chat-messages'>
                <div className='grid grid-cols-12 gap-y-2'>
                    {/**
                     * bienvenida
                     */}
                    <GptMessage text='soy su asistente personal, ¿en qué puedo ayudarlo?' />
                    <MyMessage text='Hola, me gustaría corregir la ortografía de una frase.' />

                </div>
            </div>
        </div>
    )
}
