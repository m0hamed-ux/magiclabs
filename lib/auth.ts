import { useSignUp, useSignIn } from "@clerk/nextjs";
import { useRouter } from 'next/navigation';


export const signUpUser = async (email: string, password: string, firstName: string, lastName: string) => {
    const { signUp } = useSignUp();
    if (!signUp ) return;
    try {
        const result = await signUp!.create({
            emailAddress: email,
            password: password,
            firstName: firstName,
            lastName: lastName,
        });
        
        if (result.status === "complete") {
            await signUp!.prepareEmailAddressVerification({ strategy: "email_code" });
            return { success: true, message: "Sign-up complete. Verification email sent." };
        }
    } catch (error: any) {
        return { success: false, message: error.message || "Sign-up failed." };
    }
}

export const verifyUserEmail = async (emailCode: string) => {
    const { signUp, setActive } = useSignUp();
    const router = useRouter();
    if (!signUp ) return;
    try {
        const result = await signUp!.attemptEmailAddressVerification({ code: emailCode });
        if (result.status === "complete") {
            await setActive({ session: result.createdSessionId });
            router.replace("/dashboard");
            return { success: true, message: "Email verified successfully." };
        }
    } catch (error: any) {
        return { success: false, message: error.message || "Email verification failed." };
    }
}

export const signInUser = async (email: string, password: string) => {
    const { signIn, setActive } = useSignIn();
    const router = useRouter();
    if (!signIn ) return;
    try {
        const result = await signIn!.create({
            identifier: email,
            password: password,
        });
        if (result.status === "complete") {
            await setActive({ session: result.createdSessionId });
            router.replace("/dashboard");
            return { success: true, message: "Sign-in successful." };
        }
    } catch (error: any) {
        return { success: false, message: error.message || "Sign-in failed." };
    }
}

