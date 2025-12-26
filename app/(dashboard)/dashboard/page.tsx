import DashboardClient from "@/components/blocks/dashboard-client";
import { auth } from "@clerk/nextjs/server";

export default async function DashboardPage() {
    const { has } = await auth();
    
    let userPlan = "No Plan";
    if (has!({plan: 'pro_user'})){
        userPlan = "Pro";
    } else if (has!({plan: 'free_user'})){
        userPlan = "Free";
    }

    return (
        <DashboardClient userPlan={userPlan} />
    );
}
