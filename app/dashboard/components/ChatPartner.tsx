"use client"

import { Button } from "@/components/ui/button";
import axios from "axios";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { IoChatbubble } from "react-icons/io5";

type Props = {
  storeId: string;
};

export default function ChatButton({ storeId }: Props) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  
  const handleConversation = async () => {
    try {
      setLoading(true);

      const res = await axios.post("/api/conversation/start", {
        storeId,
      });

      router.push(`/chat/${res.data.id}`);

      console.log(res.data.id);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (

    
    <Button
      onClick={handleConversation}
      disabled={loading}
      variant={"secondary"}
      className="p-[20px] md:p-0 gap-2 py-5 text-sm font-medium shadow-sm transition-all hover:shadow-md
       "
    >
      <IoChatbubble />
      <span className="hidden lg:flex">Chat Partner</span>


    </Button>
  );
}


// "use client";

// import { useState } from "react";
// import { FaPaperPlane } from "react-icons/fa";
// import { CheckCircle2, Loader2, Mail, Phone, User } from "lucide-react";

// import { Button } from "@/components/ui/button";
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import axios from "axios";

// interface ChatStore {
//   storeId: string;
// }

// type FormErrors = Partial<Record<"name" | "email" | "phone", string>>;

// const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// const INPUT_CLASS = "h-11 pl-10 text-base";

// export default function ChatButton({ storeId }: ChatStore) {
//   const [open, setOpen] = useState(false);
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [phone, setPhone] = useState("");
//   const [errors, setErrors] = useState<FormErrors>({});
//   const [loading, setLoading] = useState(false);
//   const [success, setSuccess] = useState(false);
//   const [serverError, setServerError] = useState("");

//   const resetForm = () => {
//     setName("");
//     setEmail("");
//     setPhone("");
//     setErrors({});
//     setServerError("");
//     setSuccess(false);
//   };

//   const handleOpenChange = (value: boolean) => {
//     setOpen(value);
//     // Reset after the close animation finishes
//     if (!value) setTimeout(resetForm, 200);
//   };

//   const validate = () => {
//     const next: FormErrors = {};
//     if (name.trim().length < 2) next.name = "Please enter your full name.";
//     if (!EMAIL_REGEX.test(email.trim()))
//       next.email = "Enter a valid email address.";
//     if (phone.replace(/\D/g, "").length < 10)
//       next.phone = "Enter a valid phone number.";
//     setErrors(next);
//     return Object.keys(next).length === 0;
//   };

// const handleSubmit = async (e: React.FormEvent) => {
//   e.preventDefault();
//   setServerError("");
//   if (!validate()) return;

//   setLoading(true);
//   try {
//     await axios.post("/api/visitrequests", {
//       name: name.trim(),
//       email: email.trim(),
//       phone: phone.trim(),
//       url: storeId,
//     });
//     setSuccess(true);
//   } catch (error) {
//     if (axios.isAxiosError(error)) {
//       // Shows the message from your API route if there is one
//       setServerError(
//         error.response?.data?.error ?? "Something went wrong. Please try again."
//       );
//     } else {
//       setServerError("Something went wrong. Please try again.");
//     }
//   } finally {
//     setLoading(false);
//   }
// };

//   return (
//     <Dialog open={open} onOpenChange={handleOpenChange}>
//       <DialogTrigger asChild>
//         <Button className="w-full gap-2 py-5 text-sm font-medium shadow-sm transition-all hover:shadow-md">
//           <FaPaperPlane className="h-4 w-4" />
//         <span className="md:flex "> Request Visit</span> 
//         </Button>
//       </DialogTrigger>

//       <DialogContent className="gap-0 overflow-hidden p-0 sm:max-w-[540px]">
//         {success ? (
//           <div className="flex flex-col items-center px-6 py-12 text-center">
//             <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-950">
//               <CheckCircle2 className="h-9 w-9 text-green-600" />
//             </div>
//             <DialogTitle className="text-xl">Request sent!</DialogTitle>
//             <DialogDescription className="mt-2 max-w-xs">
//               Thanks, {name.split(" ")[0]}. The store owner will contact you
//               shortly to confirm your visit.
//             </DialogDescription>
//             <Button
//               className="mt-6 md:w-full"
//               onClick={() => handleOpenChange(false)}
//             >
//               Done
//             </Button>
//           </div>
//         ) : (
//           <>
//             <DialogHeader className="space-y-2 border-b bg-muted/40 px-6 py-5 text-left">
//               <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
//                 <FaPaperPlane className="h-4 w-4" />
//               </div>
//               <DialogTitle className="text-xl">Request a visit</DialogTitle>
//               <DialogDescription>
//                 Share your details and the owner will get back to you to
//                 schedule a time.
//               </DialogDescription>
//             </DialogHeader>

//             <form
//               onSubmit={handleSubmit}
//               noValidate
//               className="space-y-5 px-6 py-6"
//             >
//               <Field
//                 id="name"
//                 label="Full name"
//                 icon={<User className="h-4 w-4" />}
//                 error={errors.name}
//               >
//                 <Input
//                   id="name"
//                   placeholder="John Doe"
//                   autoComplete="name"
//                   value={name}
//                   onChange={(e) => setName(e.target.value)}
//                   aria-invalid={!!errors.name}
//                   className={INPUT_CLASS}
//                 />
//               </Field>

//               <Field
//                 id="email"
//                 label="Email address"
//                 icon={<Mail className="h-4 w-4" />}
//                 error={errors.email}
//               >
//                 <Input
//                   id="email"
//                   type="email"
//                   placeholder="you@example.com"
//                   autoComplete="email"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   aria-invalid={!!errors.email}
//                   className={INPUT_CLASS}
//                 />
//               </Field>

//               <Field
//                 id="phone"
//                 label="Phone number"
//                 icon={<Phone className="h-4 w-4" />}
//                 error={errors.phone}
//               >
//                 <Input
//                   id="phone"
//                   type="tel"
//                   inputMode="tel"
//                   placeholder="+91 98765 43210"
//                   autoComplete="tel"
//                   value={phone}
//                   onChange={(e) => setPhone(e.target.value)}
//                   aria-invalid={!!errors.phone}
//                   className={INPUT_CLASS}
//                 />
//               </Field>

//               {serverError && (
//                 <p
//                   role="alert"
//                   className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive"
//                 >
//                   {serverError}
//                 </p>
//               )}

//               <Button
//                 type="submit"
//                 disabled={loading}
//                 className="w-full py-5  text-sm"
//               >
//                 {loading ? (
//                   <>
//                     <Loader2 className="mr-2 h-4 w-4 animate-spin" />
//                     Sending...
//                   </>
//                 ) : (
//                   "Submit request"
//                 )}
//               </Button>

//               <p className="text-center text-xs text-muted-foreground">
//                 Your details are only shared with this store owner.
//               </p>
//             </form>
//           </>
//         )}
//       </DialogContent>
//     </Dialog>
//   );
// }

// /* Reusable field wrapper: label + icon + error message */
// function Field({
//   id,
//   label,
//   icon,
//   error,
//   children,
// }: {
//   id: string;
//   label: string;
//   icon: React.ReactNode;
//   error?: string;
//   children: React.ReactNode;
// }) {
//   return (
//     <div className="space-y-1.5">
//       <Label htmlFor={id}>{label}</Label>
//       <div className="relative flex items-center">
//         <span className="pointer-events-none absolute left-3 flex h-full items-center text-muted-foreground">
//           {icon}
//         </span>
//         {children}
//       </div>
//       {error && (
//         <p className="text-xs text-destructive" role="alert">
//           {error}
//         </p>
//       )}
//     </div>
//   );
// }