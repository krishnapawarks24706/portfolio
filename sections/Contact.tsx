
import React from 'react';
import { motion } from 'framer-motion';
import { useForm, SubmitHandler } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { toast } from 'react-toastify';

import Section from '../components/Section';
import { CONTACT_INFO, SOCIAL_LINKS } from '../constants';
import { linkProps, placeholderClass } from '../data/profile';

// --- Form Schema and Type ---
interface IFormInputs {
    name: string;
    email: string;
    subject?: string;
    message: string;
}

const schema = yup.object({
    name: yup.string().required('Name is required.'),
    email: yup.string().email('Email is invalid.').required('Email is required.'),
    // FIX: Made 'subject' optional to match the IFormInputs interface. This resolves type conflicts with react-hook-form.
    subject: yup.string().optional(),
    message: yup.string().required('Message is required.').max(1000, 'Message must be 1000 characters or less.'),
}).required();


// --- Reusable Input Field with Floating Label and react-hook-form integration ---
interface FormFieldProps {
    id: string;
    name: keyof IFormInputs;
    type: 'text' | 'email';
    register: any;
    label: string;
    error?: string;
}

const FormField: React.FC<FormFieldProps> = ({ id, name, type, register, label, error }) => (
    <div className="relative">
        <input
            id={id}
            type={type}
            {...register(name)}
            placeholder=" "
            className={`block w-full px-4 py-3 bg-transparent border-2 rounded-lg appearance-none peer focus:outline-none focus:ring-0 ${
                error 
                ? 'border-red-500 focus:border-red-500' 
                : 'border-[rgb(var(--border-secondary))] focus:border-[rgb(var(--text-accent))]'
            }`}
        />
        <label
            htmlFor={id}
            className={`absolute text-sm duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-[rgb(var(--bg-primary))] px-2 peer-focus:px-2 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto start-1 ${
                error 
                ? 'text-red-500 peer-focus:text-red-500' 
                : 'text-[rgb(var(--text-muted))] peer-focus:text-[rgb(var(--text-accent))]'
            }`}
        >
            {label}
        </label>
        {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
);

// --- Main Contact Section Component ---
const Contact: React.FC = () => {
    const { register, handleSubmit, formState: { errors, isSubmitting, isDirty, isValid }, reset, watch } = useForm<IFormInputs>({
        resolver: yupResolver(schema),
        mode: 'onChange' // Validate on change for better UX
    });
    
    const messageValue = watch('message', '');

    const onSubmit: SubmitHandler<IFormInputs> = async (data) => {
        const promise = fetch('/api/contact', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        }).then(async (res) => {
            if (!res.ok) {
                const errorData = await res.json();
                throw new Error(errorData.message || 'Something went wrong');
            }
            return res.json();
        });

        toast.promise(
            promise,
            {
                pending: 'Sending your message...',
                success: {
                    render({data}: any){
                        reset(); // Reset form on success
                        return data.message || 'Message sent successfully! 🎉';
                    }
                },
                error: {
                    render({data}: any){
                        return data.message || 'Failed to send message. 😞';
                    }
                }
            }
        );
    };
    
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
        >
            <Section id="contact" title="📬 Get In Touch">
                 <div className="relative max-w-6xl mx-auto bg-[rgb(var(--bg-primary))] rounded-2xl shadow-2xl p-6 sm:p-10 overflow-hidden">
                    <div className="absolute inset-0 -z-10 bg-gradient-to-br from-sky-100 via-slate-50 to-blue-100 dark:from-slate-800/50 dark:via-sky-900/10 dark:to-slate-900/50 opacity-50"></div>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                        {/* Left Side: Form */}
                        <div>
                            <h3 className="text-2xl font-bold text-[rgb(var(--text-primary))] mb-2">Send me a message</h3>
                            <p className="text-[rgb(var(--text-secondary))] mb-6">Have a question or an opportunity in mind? Let's talk.</p>
                            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
                                <FormField id="name" name="name" type="text" register={register} label="Your Name" error={errors.name?.message} />
                                <FormField id="email" name="email" type="email" register={register} label="Your Email" error={errors.email?.message} />
                                <FormField id="subject" name="subject" type="text" register={register} label="Subject (Optional)" error={errors.subject?.message} />
                                <div className="relative">
                                    <textarea id="message" {...register('message')} rows={5} placeholder=" " className={`block w-full px-4 py-3 bg-transparent border-2 rounded-lg appearance-none peer focus:outline-none focus:ring-0 resize-none ${errors.message ? 'border-red-500 focus:border-red-500' : 'border-[rgb(var(--border-secondary))] focus:border-[rgb(var(--text-accent))]'}`}></textarea>
                                    <label htmlFor="message" className={`absolute text-sm duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-[rgb(var(--bg-primary))] px-2 peer-focus:px-2 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-6 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 start-1 ${errors.message ? 'text-red-500 peer-focus:text-red-500' : 'text-[rgb(var(--text-muted))] peer-focus:text-[rgb(var(--text-accent))]'}`}>Your Message</label>
                                    <div className="absolute bottom-2 right-2 text-xs text-[rgb(var(--text-muted))]">{messageValue.length}/1000</div>
                                    {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message.message}</p>}
                                </div>
                                <button type="submit" disabled={isSubmitting || !isDirty || !isValid} className="w-full bg-[rgb(var(--bg-accent))] text-[rgb(var(--text-on-accent))] px-6 py-3 rounded-lg font-semibold hover:bg-[rgb(var(--bg-accent-hover))] transition-all duration-300 shadow-lg transform hover:scale-105 disabled:bg-sky-300 dark:disabled:bg-sky-800 disabled:scale-100 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                                    {isSubmitting ? (
                                        <>
                                            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                                            Sending...
                                        </>
                                    ) : 'Send Message'}
                                </button>
                            </form>
                        </div>
                        {/* Right Side: Contact Info */}
                        <div>
                            <h3 className="text-2xl font-bold text-[rgb(var(--text-primary))] mb-2">Contact Information</h3>
                            <p className="text-[rgb(var(--text-secondary))] mb-6">Find me on these platforms or use my direct contact info.</p>
                            <div className="space-y-4">
                                {CONTACT_INFO.map(info => (
                                    <div key={info.label} className="flex items-start gap-4 p-4 bg-[rgb(var(--bg-secondary)_/_0.5)] rounded-lg shadow-md">
                                        <div className="text-[rgb(var(--text-accent))] mt-1">{info.icon}</div>
                                        <div className="flex-grow">
                                            <p className="font-semibold text-[rgb(var(--text-primary))]">{info.label}</p>
                                            <a href={info.href} className="text-[rgb(var(--text-secondary))] hover:text-[rgb(var(--text-accent))] transition-colors">{info.value}</a>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-8">
                                 <h4 className="font-bold text-[rgb(var(--text-primary))] mb-4">Follow Me</h4>
                                 <div className="flex space-x-4">
                                    {SOCIAL_LINKS.map(link => (
                                        <a key={link.name} {...linkProps(link.href)} aria-label={link.name} className={`p-3 bg-[rgb(var(--bg-secondary)_/_0.5)] rounded-full shadow-md text-[rgb(var(--text-secondary))] hover:text-white hover:bg-[rgb(var(--bg-accent))] transition-all duration-300 transform hover:scale-110${placeholderClass(link.href)}`}>
                                            {React.cloneElement(link.icon, { className: 'h-6 w-6' })}
                                        </a>
                                    ))}
                                 </div>
                            </div>
                        </div>
                    </div>
                </div>
            </Section>
        </motion.div>
    );
};

export default Contact;
