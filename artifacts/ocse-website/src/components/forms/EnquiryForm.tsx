import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useSubmitEnquiry } from "@workspace/api-client-react";
import { Loader2 } from "lucide-react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { academics } from "@/config/site";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().min(7, "Please enter a valid phone number"),
  email: z.string().email("Invalid email").optional().or(z.literal("")),
  gradeApplyingFor: z.string().min(1, "Please select a grade"),
  message: z.string().max(1000).optional(),
  honeypot: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

interface EnquiryFormProps {
  className?: string;
  source?: string;
}

export function EnquiryForm({ className = "", source = "Website" }: EnquiryFormProps) {
  const { toast } = useToast();
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      gradeApplyingFor: "",
      message: "",
      honeypot: "",
    },
  });

  const submitMutation = useSubmitEnquiry();

  // Extract all grades into a flat array
  const allGrades = academics.gradeBands.flatMap(band => 
    band.grades.split(", ").map(g => g.trim())
  );
  // Manual fix for formatting since "Class I – V" isn't split nicely by comma
  const gradesList = [
    "Nursery", "LKG", "UKG", 
    "Class I", "Class II", "Class III", "Class IV", "Class V", 
    "Class VI", "Class VII", "Class VIII", 
    "Class IX", "Class X", 
    "Class XI (Science)", "Class XI (Commerce)", "Class XI (Arts)",
    "Class XII (Science)", "Class XII (Commerce)", "Class XII (Arts)"
  ];

  const onSubmit = (data: FormValues) => {
    // Honeypot check for bots
    if (data.honeypot) return;

    submitMutation.mutate({
      data: {
        name: data.name,
        phone: data.phone,
        email: data.email || null,
        gradeApplyingFor: data.gradeApplyingFor,
        message: data.message || `Source: ${source}`,
      }
    }, {
      onSuccess: () => {
        toast({
          title: "Thank you!",
          description: "Our admissions team will contact you shortly.",
        });
        form.reset();
      },
      onError: () => {
        toast({
          title: "Submission failed",
          description: "Something went wrong. Please call us directly.",
          variant: "destructive"
        });
      }
    });
  };

  return (
    <div className={`bg-white rounded-2xl shadow-sm border p-6 md:p-8 ${className}`}>
      <h3 className="text-2xl font-bold font-heading mb-6 text-primary">Enquire Now</h3>
      
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
          {/* Honeypot field (hidden) */}
          <input
            {...form.register("honeypot")}
            style={{ display: "none" }}
            tabIndex={-1}
            autoComplete="off"
          />

          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Full Name *</FormLabel>
                <FormControl>
                  <Input placeholder="Parent or Guardian's name" {...field} data-testid="input-name" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone Number *</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. +91 9876543210" type="tel" {...field} data-testid="input-phone" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email Address</FormLabel>
                  <FormControl>
                    <Input placeholder="Optional" type="email" {...field} data-testid="input-email" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="gradeApplyingFor"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Grade Applying For *</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger data-testid="select-grade">
                      <SelectValue placeholder="Select a grade" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {gradesList.map((grade) => (
                      <SelectItem key={grade} value={grade}>{grade}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="message"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Any questions?</FormLabel>
                <FormControl>
                  <Textarea 
                    placeholder="Tell us what you'd like to know..." 
                    className="resize-none min-h-[100px]" 
                    {...field} 
                    data-testid="input-message"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button 
            type="submit" 
            className="w-full h-12 text-lg font-semibold bg-accent hover:bg-accent/90 text-primary-foreground"
            disabled={submitMutation.isPending}
            data-testid="button-submit-enquiry"
          >
            {submitMutation.isPending ? (
              <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Submitting...</>
            ) : (
              "Submit Enquiry"
            )}
          </Button>
          
          {submitMutation.isSuccess && (
            <div aria-live="polite" className="sr-only">
              Thank you! Our admissions team will contact you shortly.
            </div>
          )}
        </form>
      </Form>
    </div>
  );
}
