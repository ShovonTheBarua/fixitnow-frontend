// "use client";
// import { cn } from "cn";

// import { Button } from "@/components/ui/button";
// import {
//   Field,
//   FieldContent,
//   FieldDescription,
//   FieldGroup,
//   FieldLabel,
//   FieldSeparator,
//   FieldTitle,
// } from "@/components/ui/field";
// import { Input } from "@/components/ui/input";
// import { RadioGroup, RadioGroupItem } from "./radio-group";

// export function SignupForm({
//   className,
//   ...props
// }: React.ComponentProps<"form">) {
//   return (
//     <form className={cn("flex flex-col gap-6", className)} {...props}>
//       <FieldGroup>
//         <div className="flex flex-col items-center gap-1 text-center">
//           <h1 className="text-2xl font-bold">Create your account</h1>
//           <p className="text-sm text-balance text-muted-foreground">
//             Fill in the form below to create your account
//           </p>
//         </div>
//         <Field>
//           <FieldLabel htmlFor="name">Full Name</FieldLabel>
//           <Input
//             id="name"
//             type="text"
//             placeholder="John Doe"
//             required
//             className="bg-background"
//           />
//         </Field>
//         <Field>
//           <FieldLabel htmlFor="email">Email</FieldLabel>
//           <Input
//             id="email"
//             type="email"
//             placeholder="m@example.com"
//             required
//             className="bg-background"
//           />
//         </Field>
//         <Field>
//           <FieldLabel htmlFor="password">Password</FieldLabel>
//           <Input
//             id="password"
//             type="password"
//             required
//             className="bg-background"
//           />
//           <FieldDescription>
//             Must be at least 8 characters long.
//           </FieldDescription>
//         </Field>

//         <Field>
//           <FieldLabel htmlFor="password">Role</FieldLabel>

//           <RadioGroup defaultValue="plus" className="max-w-sm">
//             <FieldLabel htmlFor="plus-plan">
//               <Field orientation="horizontal">
//                 <FieldContent>
//                   <FieldTitle>User</FieldTitle>
//                   <FieldDescription>I want book service</FieldDescription>
//                 </FieldContent>
//                 <RadioGroupItem value="USER" id="plus-plan" />
//               </Field>
//             </FieldLabel>
//             <FieldLabel htmlFor="pro-plan">
//               <Field orientation="horizontal">
//                 <FieldContent>
//                   <FieldTitle>Technician</FieldTitle>
//                   <FieldDescription>I want to provide service</FieldDescription>
//                 </FieldContent>
//                 <RadioGroupItem value="TECHNICIAN" id="pro-plan" />
//               </Field>
//             </FieldLabel>
//           </RadioGroup>
//         </Field>
//         <Field>
//           <Button type="submit">Create Account</Button>
//           <FieldDescription className="px-6 text-center">
//             Already have an account? <a href="#">Sign in</a>
//           </FieldDescription>
//         </Field>
//       </FieldGroup>
//     </form>
//   );
// }
