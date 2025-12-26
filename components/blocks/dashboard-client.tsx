'use client';

import ChatInput from "@/components/blocks/chatInput";
import SideBar from "@/components/blocks/sideBar";
import { useState, useEffect } from "react";
import { useRouter } from 'next/navigation';
import { useUser } from "@clerk/nextjs";

interface DashboardClientProps {
    userPlan: string;
}

export default function DashboardClient({ userPlan }: DashboardClientProps) {
    const [isOpen, setIsOpen] = useState(true);
    const { user } = useUser();
    const router = useRouter();
    useEffect(() => {
        if (!user) {
            router.replace('/signin');
        }
    }, [user, router]);
    return (
        <div className="flex">
            <SideBar isOpen={isOpen} setIsOpen={setIsOpen} userPlan={userPlan} user={user!} />
            <div className="flex-1 p-1 flex flex-col items-center justify-center min-h-screen">
                <div className="w-full min-h-screen flex flex-col gap-8 items-center justify-center">
                    <div className="flex flex-col gap-2 items-center justify-center">
                        <h1 className="font-medium  text-2xl">Welcome, {user?.fullName} Ready to create?</h1>
                        <p className="text-gray-500">Imagine and let your creativity flow with MagicLabs.</p>
                    </div>
                    <ChatInput />
                </div>
            </div>
        </div>
    );
}
