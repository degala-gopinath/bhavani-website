/*
 * Admissions enquiry form — fields exactly as the brief:
 * Name (required), Phone (required), Course (12 + “Not sure”), Branch, Message (optional).
 * Course / branch are pre-selected from the URL (?course=<slug>&branch=Boduppal) or the defaultBranch prop.
 * Frontend only: on submit, WhatsApp opens with the details pre-filled (see src/services/enquiry.js).
 * The page never says the enquiry was received — the visitor completes it by tapping Send in WhatsApp.
 */
import {useEffect, useRef, useState} from 'react';
import {useSearchParams} from 'react-router-dom';
import {contact, links} from '../config/site';
import {branchOptions} from '../data/branches';
import {courseOptions, findCourse} from '../data/courses';
import {enquiryWhatsAppLink, openWhatsApp, validateEnquiry} from '../services/enquiry';
import Icon from './Icon';

export default function EnquiryForm({defaultBranch = branchOptions[0], title = 'Admissions enquiry', id = 'enquiry'}) {
  const [params] = useSearchParams();
  const [values, setValues] = useState({name: '', phone: '', course: 'Not sure', branch: defaultBranch, message: '', company: ''});
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | opened (WhatsApp opened with the details)
  const statusRef = useRef(null);
  const formRef = useRef(null);

  // Apply ?course= and ?branch= after hydration (keeps the pre-rendered HTML identical).
  useEffect(() => {
    const course = findCourse(params.get('course') || '');
    const branch = branchOptions.find(b => b.toLowerCase() === (params.get('branch') || '').toLowerCase());
    setValues(v => ({...v, course: course ? course.name : v.course, branch: branch || v.branch}));
  }, [params]);

  useEffect(() => {
    if (status === 'opened') statusRef.current?.focus();
  }, [status]);

  const update = e => {
    const {name, value} = e.target;
    setValues(v => ({...v, [name]: value}));
    if (errors[name]) setErrors(err => ({...err, [name]: undefined}));
  };

  const whatsappLink = enquiryWhatsAppLink(values);

  const onSubmit = e => {
    e.preventDefault();
    if (values.company) return; // hidden spam trap filled in → silently ignore bots
    const found = validateEnquiry(values);
    setErrors(found);
    if (Object.keys(found).length) {
      formRef.current?.querySelector(`[name="${Object.keys(found)[0]}"]`)?.focus();
      return;
    }
    openWhatsApp(whatsappLink);
    setStatus('opened');
  };

  if (status === 'opened') {
    return (
      <div className="enquiry-card" id={id}>
        <div className="form-success" role="status" tabIndex={-1} ref={statusRef}>
          <span className="success-icon" aria-hidden="true"><Icon name="whatsapp" size={30}/></span>
          <h2>One more step — tap Send in WhatsApp</h2>
          <p>WhatsApp has opened with your details filled in. Please tap <strong>Send</strong> to complete your enquiry. For urgent enquiry, call {contact.phoneDisplay}.</p>
          <div className="form-error-actions">
            <a className="btn btn-whatsapp" href={whatsappLink} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" size={18}/> Open WhatsApp again</a>
            <a className="btn btn-primary" href={links.call}><Icon name="phone" size={18}/> Call {contact.phoneDisplay}</a>
          </div>
          <button type="button" className="text-link" onClick={() => setStatus('idle')}>Edit my details</button>
        </div>
      </div>
    );
  }

  const field = (name, label, input, hint) => (
    <div className={`field ${errors[name] ? 'has-error' : ''}`}>
      <label htmlFor={`${id}-${name}`}>{label}</label>
      {input}
      {hint && <p className="field-hint" id={`${id}-${name}-hint`}>{hint}</p>}
      {errors[name] && <p className="field-error" id={`${id}-${name}-error`}>{errors[name]}</p>}
    </div>
  );
  const aria = name => ({
    id: `${id}-${name}`,
    name,
    value: values[name],
    onChange: update,
    'aria-invalid': errors[name] ? 'true' : undefined,
    'aria-describedby': errors[name] ? `${id}-${name}-error` : undefined
  });

  return (
    <div className="enquiry-card" id={id}>
      <form ref={formRef} className="enquiry-form" onSubmit={onSubmit} noValidate aria-labelledby={`${id}-title`}>
        <h2 id={`${id}-title`}>{title}</h2>
        <p className="form-intro">Fill in your details and we will call you back.</p>

        {field('name', <>Name <span className="req">(required)</span></>, <input type="text" autoComplete="name" required maxLength={80} {...aria('name')}/>)}
        {field('phone', <>Phone <span className="req">(required)</span></>, <input type="tel" inputMode="tel" autoComplete="tel" required maxLength={20} placeholder="10-digit mobile number" {...aria('phone')}/>)}
        <div className="field-row">
          {field('course', 'Course', <select {...aria('course')}>{courseOptions.map(c => <option key={c} value={c}>{c}</option>)}</select>)}
          {field('branch', 'Branch', <select {...aria('branch')}>{branchOptions.map(b => <option key={b} value={b}>{b}</option>)}</select>)}
        </div>
        {field('message', <>Message <span className="opt">(optional)</span></>, <textarea rows={4} maxLength={1000} {...aria('message')}/>)}

        {/* Spam trap — hidden from people and screen readers */}
        <div className="hp" aria-hidden="true">
          <label htmlFor={`${id}-company`}>Company</label>
          <input id={`${id}-company`} name="company" tabIndex={-1} autoComplete="off" value={values.company} onChange={update}/>
        </div>

        <button type="submit" className="btn btn-whatsapp btn-block"><Icon name="whatsapp" size={18}/> Enquire Now on WhatsApp</button>
        <p className="form-note">Your details open in WhatsApp — tap Send to complete. Prefer to talk? <a href={links.call}>Call {contact.phoneDisplay}</a>.</p>
      </form>
    </div>
  );
}
