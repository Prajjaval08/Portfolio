import React from 'react'
import { useForm } from 'react-hook-form'
import { send } from '@emailjs/browser'

type FormData = {
  name: string
  email: string
  message: string
}

export default function Contact() {
  const { register, handleSubmit, reset } = useForm<FormData>()

  const onSubmit = async (data: FormData) => {
    try {
      const service = import.meta.env.VITE_EMAILJS_SERVICE_ID
      const template = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

      await send(service, template, data as any, publicKey)
      alert('Message sent — check your inbox!')
      reset()
    } catch (err) {
      console.error(err)
      alert('Failed to send message.')
    }
  }

  return (
    <section className="max-w-xl">
      <h2 className="text-2xl font-semibold">Contact</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="mt-6 flex flex-col gap-4">
        <input {...register('name')} placeholder="Your name" className="p-3 bg-gray-800 rounded" />
        <input {...register('email')} placeholder="Your email" className="p-3 bg-gray-800 rounded" />
        <textarea {...register('message')} placeholder="Message" rows={6} className="p-3 bg-gray-800 rounded" />
        <button type="submit" className="px-4 py-2 bg-indigo-600 rounded hover:bg-indigo-500">Send</button>
      </form>
      <p className="mt-4 text-sm text-gray-400">This uses EmailJS — set `VITE_EMAILJS_*` env vars before running.</p>
    </section>
  )
}
