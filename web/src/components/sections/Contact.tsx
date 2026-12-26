import { CheckCircle2, AlertCircle, Copy, Github, Linkedin, Mail, Send, Download, Loader2 } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { profile } from '../../data/profile'
import {
  gmailComposeUrl,
  isContactConfigured,
  openMailtoContact,
  sendContactEmail,
  type ContactPayload,
} from '../../lib/sendContact'

type FormStatus = 'idle' | 'loading' | 'success' | 'draft' | 'error' | 'copied'

export function Contact() {
  const useApi = isContactConfigured()
  const [status, setStatus] = useState<FormStatus>('idle')
  const [errorMessage, setErrorMessage] = useState('')
  const [payload, setPayload] = useState<ContactPayload>({name:'',email:'',message:''})

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const next = {
      name: String(data.get('name') ?? '').trim(),
      email: String(data.get('email') ?? '').trim(),
      message: String(data.get('message') ?? '').trim(),
    }
    setPayload(next)
    if (!next.name || !next.email || !next.message) {
      setStatus('error'); setErrorMessage('Vui lòng nhập đầy đủ họ tên, email và nội dung.'); return
    }
    setErrorMessage('')
    if (!useApi) {
      try { openMailtoContact(next); setStatus('draft') }
      catch { setStatus('error'); setErrorMessage('Không thể mở ứng dụng email. Bạn có thể sao chép nội dung và gửi trực tiếp.') }
      return
    }
    setStatus('loading')
    try { await sendContactEmail(next); setStatus('success'); form.reset() }
    catch { setStatus('error'); setErrorMessage('Chưa thể gửi tin nhắn. Hãy thử lại hoặc gửi trực tiếp qua ứng dụng email.') }
  }

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText('Gửi đến: ' + profile.email + '\nNgười gửi: ' + payload.name + '\nEmail: ' + payload.email + '\n\n' + payload.message)
      setStatus('copied')
    } catch { setStatus('error'); setErrorMessage('Không thể sao chép tự động. Bạn vẫn có thể sao chép nội dung từ biểu mẫu.') }
  }

  return (
    <section id="contact" className="section-padding">
      <div className="section-heading"><div><p className="text-label-caps text-secondary">04 / GET IN TOUCH</p><h2>Cùng xây dựng điều gì đó<span>?</span></h2><p>Mình sẵn sàng trao đổi về cơ hội Fresher Full-stack và những dự án thú vị.</p></div></div>
      <div className="contact-layout">
        <div className="contact-info">
          <p className="text-label-caps text-primary-container">KẾT NỐI TRỰC TIẾP</p>
          <a href={profile.social.email} className="contact-link"><Mail size={22}/><span><small>Email</small>{profile.email}</span></a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="contact-link"><Github size={22}/><span><small>GitHub</small>{profile.githubUsername}</span></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="contact-link"><Linkedin size={22}/><span><small>LinkedIn</small>Nông Hùng Phi</span></a>
          <a href={profile.cv} download="Nong-Hung-Phi-CV.pdf" className="contact-link"><Download size={22}/><span><small>Hồ sơ PDF</small>Tải CV của mình</span></a>
        </div>
        <form onInput={() => { if(status !== 'loading') { setStatus('idle'); setErrorMessage('') } }} onSubmit={handleSubmit} className="contact-form">
          <p className="text-label-caps text-primary-container">ĐỂ LẠI TIN NHẮN</p>
          <div className="contact-field"><label htmlFor="contact-name">Họ tên</label><input id="contact-name" name="name" required maxLength={100} disabled={status==='loading'} type="text" autoComplete="name" placeholder="Tên của bạn"/></div>
          <div className="contact-field"><label htmlFor="contact-email">Email</label><input id="contact-email" name="email" required maxLength={254} disabled={status==='loading'} type="email" autoComplete="email" placeholder="you@company.com"/></div>
          <div className="contact-field"><label htmlFor="contact-message">Nội dung</label><textarea id="contact-message" name="message" required maxLength={3000} disabled={status==='loading'} rows={4} placeholder="Bạn muốn trao đổi điều gì?"/></div>
          {!useApi && <p className="text-xs leading-relaxed text-on-surface-variant">Biểu mẫu mở ứng dụng email của bạn với nội dung điền sẵn. Bạn cần nhấn Gửi trong ứng dụng đó; nếu máy chưa có ứng dụng email, có thể mở Gmail trên web.</p>}
          <div aria-live="polite">
            {status==='success' && <p className="contact-status"><CheckCircle2 size={18}/>Đã gửi tin nhắn. Cảm ơn bạn!</p>}
            {status==='draft' && <p className="contact-status"><Mail size={18}/>Nội dung email đã được chuẩn bị. Nhấn Gửi trong ứng dụng email để hoàn tất.</p>}
            {status==='copied' && <p className="contact-status"><CheckCircle2 size={18}/>Đã sao chép nội dung.</p>}
            {status==='error' && <p className="contact-status contact-error"><AlertCircle size={18}/>{errorMessage}</p>}
          </div>
          <div className="flex flex-wrap gap-3">
            <button type="submit" disabled={status==='loading'} className="inline-flex items-center gap-2 rounded-lg px-5 py-3 font-semibold bg-primary-container text-on-primary-container hover:brightness-110 disabled:opacity-60">
              {status==='loading' ? <Loader2 size={18} className="animate-spin"/> : <Send size={18}/>}
              {status==='loading' ? 'Đang gửi…' : useApi ? 'Gửi tin nhắn' : 'Mở ứng dụng email'}
            </button>
                        {['draft','error','copied'].includes(status) && payload.name && payload.email && payload.message && <a href={gmailComposeUrl(payload)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-outline-variant/50 px-4 py-3 text-sm"><Mail size={16}/> Mở Gmail</a>}
            {['draft','error','copied'].includes(status) && payload.message && <button type="button" onClick={copyMessage} className="inline-flex items-center gap-2 rounded-lg border border-outline-variant/50 px-4 py-3 text-sm"><Copy size={16}/> Sao chép</button>}
          </div>
        </form>
      </div>
    </section>
  )
}


