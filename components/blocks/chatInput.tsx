'use client';

import { useRef, useState } from "react";
import { Paperclip, Box, Lightbulb, ArrowUp } from "lucide-react";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card"

export default function ChatInput() {
    const inputRef = useRef<HTMLInputElement>(null);
    const [selectedApp, setSelectedApp] = useState<string>("default");
    const [isThinking, setIsThinking] = useState<boolean>(false);
    const [inputValue, setInputValue] = useState<string>("");
    const apps = [
        { label: "image generator", icon: <Box size={16} /> },
        { label: "video generator", icon: <Box size={16} /> },
        { label: "branding", icon: <Box size={16} /> },
        { label: "social media", icon: <Box size={16} /> },
    ];
    return (
        <>
        <div className="md:w-3/4 bg-gray-100/50 border w-full transition-all ease-in-out p-2 gap-6 border-gray-300 shadow-md rounded-2xl has-[input:focus]:outline-blue-300 has-[input:focus]:outline-3 flex flex-col items-center" >
            <input
                ref={inputRef}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                type="text"
                className="w-full px-3 py-2 rounded focus:outline-none"
                placeholder="What would you like to create today..."
                multiple
            />
            <div className="w-full flex justify-between">
                <div className="flex items-center justify-center gap-1">
                    <HoverCard>
                        <HoverCardTrigger asChild>
                            <button className="px-2 h-8 hover:bg-gray-200 rounded-full">
                                <Paperclip size={16} />
                            </button>
                        </HoverCardTrigger>
                        <HoverCardContent side="top" className="w-max p-1 bg-black text-white text-sm">
                            <span>Upload file</span>
                        </HoverCardContent>
                    </HoverCard>
                    <HoverCard>
                        <HoverCardTrigger asChild>
                            <button className={`px-2 h-8 flex items-center gap-1 hover:bg-gray-200 rounded-full ${selectedApp && selectedApp !== "default" ? 'bg-blue-100 text-blue-500 border border-blue-500' : ''}`}>
                                <Box size={16} /> {selectedApp !== "default" && selectedApp}      
                            </button>
                        </HoverCardTrigger>
                        <HoverCardContent side="top" className="flex flex-col w-max p-1 bg-black text-white text-sm">
                            <span className="text-sm font-medium">Apps</span>
                            <span>{selectedApp}</span>
                        </HoverCardContent>
                    </HoverCard>
                    <HoverCard>
                        <HoverCardTrigger asChild>
                            <button onClick={() => setIsThinking(!isThinking)} className={`px-2 h-8 flex items-center gap-1 hover:bg-gray-200 rounded-full ${isThinking ? 'bg-blue-100 text-blue-500 border border-blue-500' : ''}`}>
                                <Lightbulb size={16} />        
                            </button>
                        </HoverCardTrigger>
                        <HoverCardContent side="top" className="w-max p-1 bg-black text-white text-sm">
                            <span>Thinking</span>
                        </HoverCardContent>
                    </HoverCard>
                </div>
                <div>
                    <button className="bg-black p-2 rounded-full text-white hover:bg-gray-800">
                        <ArrowUp size={20} />
                    </button>
                </div>
            </div>
        </div>
        <div className="flex items-center justify-center gap-3">
            {apps.map((app, index) => (
                <button
                    key={index}
                    onClick={() => setSelectedApp(app.label)}
                    className={`px-2 h-8 flex items-center gap-1 rounded-full ${selectedApp === app.label ? 'bg-blue-100 text-blue-500 border border-blue-500' : 'bg-gray-100 text-gray-500 border border-gray-500'}`}
                >
                    <span>{app.icon}</span>
                    <span className="text-sm">{app.label}</span>
                </button>
            ))}
        </div>
        </>
    );
}