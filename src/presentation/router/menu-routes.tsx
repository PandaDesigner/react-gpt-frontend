import {
    AssitantPage,
    AudioToTextPage,
    ImageGenerationPage,
    ImageTunningPage,
    OrthographyPage,
    ProsConsPage,
    ProsConsStreamPage,
} from '@/presentation/pages';
import {
    CheckCircle,
    Headphones,
    ImageIcon,
    Languages,
    MessageSquare,
    Scale,
    User,
    Wand2,
    Waves
} from 'lucide-react';
import TextToAudioPage from '../pages/text-to-audio/TextToAudioPage';
import TranslatePage from '../pages/translate/TranslatePage';

export const menuRoutes = [
    {
        to: "/orthography",
        icon: CheckCircle,
        title: "Ortografía",
        description: "Corregir ortografía",
        component: <OrthographyPage />
    },
    {
        to: "/pros-cons",
        icon: Scale,
        title: "Pros & Cons",
        description: "Comparar pros y contras",
        component: <ProsConsPage />
    },
    {
        to: "/pros-cons-stream",
        icon: Waves,
        title: "Como stream",
        description: "Con stream de mensajes",
        component: <ProsConsStreamPage />
    },
    {
        to: "/translate",
        icon: Languages,
        title: "Traducir",
        description: "Textos a otros idiomas",
        component: <TranslatePage />
    },
    {
        to: "/text-to-audio",
        icon: Headphones,
        title: "Texto a audio",
        description: "Convertir texto a audio",
        component: <TextToAudioPage />
    },
    {
        to: "/image-generation",
        icon: ImageIcon,
        title: "Imágenes",
        description: "Generar imágenes",
        component: <ImageGenerationPage />
    },
    {
        to: "/image-tunning",
        icon: Wand2,
        title: "Editar imagen",
        description: "Generación continua",
        component: <ImageTunningPage />
    },
    {
        to: "/audio-to-text",
        icon: MessageSquare,
        title: "Audio a texto",
        description: "Convertir audio a texto",
        component: <AudioToTextPage />
    },
    {
        to: "/assistant",
        icon: User,
        title: "Asistente",
        description: "Información del asistente",
        component: <AssitantPage />
    },
];