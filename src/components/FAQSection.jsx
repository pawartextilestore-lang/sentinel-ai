import { motion } from 'framer-motion'

const faqs = [
  {
    question: 'What image formats are supported?',
    answer: 'SENTINEL AI supports PNG, JPG, JPEG, WEBP, and HEIC formats. Maximum file size is 50MB.',
  },
  {
    question: 'How accurate is the AI analysis?',
    answer: 'Our AI uses advanced vision models (GPT-4 Vision and Claude) trained on millions of images for highly accurate scene understanding and cinematic analysis.',
  },
  {
    question: 'Can I edit the generated prompts?',
    answer: 'Yes! Generated prompts are displayed in an editable console where you can copy, modify, export, or save them for later use.',
  },
  {
    question: 'Is my data private?',
    answer: 'Yes, we take privacy seriously. Your images and prompts are encrypted and only used for analysis. We never train models on user data.',
  },
  {
    question: 'What AI models do you use?',
    answer: 'SENTINEL AI leverages GPT-4.1 Vision and Claude Sonnet Vision for state-of-the-art image analysis and prompt generation.',
  },
  {
    question: 'Can I export my prompts?',
    answer: 'Absolutely! You can copy prompts to clipboard, download as text files, or save them to your account for future reference.',
  },
]

export default function FAQSection() {
  return (
    <section id="faq" className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-950 to-background">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-semibold text-white mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-white/60">Everything you need to know about SENTINEL AI</p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <motion.details
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group p-6 rounded-lg border border-white/10 glass cursor-pointer transition-all hover:border-primary/30"
            >
              <summary className="flex items-center justify-between text-white font-semibold">
                {faq.question}
                <span className="text-primary group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <motion.p
                className="mt-4 text-white/70 text-sm leading-relaxed"
              >
                {faq.answer}
              </motion.p>
            </motion.details>
          ))}
        </div>
      </div>
    </section>
  )
}
