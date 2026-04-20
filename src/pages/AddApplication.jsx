import { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { useApplications } from '../hooks/useApplications'

const schema = yup
  .object({
    company: yup.string().required('Company name is required'),
    role: yup.string().required('Role is required'),
    location: yup.string().required('Location is required'),
    salary: yup.number().typeError('Salary must be a number').required('Salary is required'),
    platform: yup.string().required('Platform is required'),
    status: yup.string().required('Status is required'),
    appliedDate: yup.string().required('Applied date is required'),
    interviewDate: yup.string().nullable(),
    notes: yup.string().max(300, 'Notes should be under 300 chars'),
  })
  .required()

const defaultValues = {
  company: '',
  role: '',
  location: 'Remote',
  salary: '',
  platform: 'LinkedIn',
  status: 'Applied',
  appliedDate: '',
  interviewDate: '',
  notes: '',
}

function AddApplication() {
  const navigate = useNavigate()
  const { id } = useParams()
  const { addApplication, updateApplication, getById } = useApplications()
  const editing = Boolean(id)
  const selected = editing ? getById(id) : null

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues,
  })

  useEffect(() => {
    if (!selected) return

    reset({
      company: selected.company,
      role: selected.role,
      location: selected.location,
      salary: selected.salary,
      platform: selected.platform,
      status: selected.status,
      appliedDate: selected.appliedDate?.slice(0, 10) || '',
      interviewDate: selected.interviewDate?.slice(0, 10) || '',
      notes: selected.notes,
    })
  }, [selected, reset])

  function onSubmit(values) {
    const payload = {
      ...values,
      salary: Number(values.salary),
      appliedDate: new Date(values.appliedDate).toISOString(),
      interviewDate: values.interviewDate ? new Date(values.interviewDate).toISOString() : '',
    }

    if (editing) {
      updateApplication(id, payload)
    } else {
      addApplication(payload)
    }

    navigate('/applications')
  }

  return (
    <section>
      <div className="section-header">
        <h1>{editing ? 'Edit Application' : 'Add Application'}</h1>
      </div>

      <form className="form-grid" onSubmit={handleSubmit(onSubmit)}>
        <label>Company Name<input {...register('company')} />{errors.company && <small>{errors.company.message}</small>}</label>
        <label>Job Role<input {...register('role')} />{errors.role && <small>{errors.role.message}</small>}</label>
        <label>Location<select {...register('location')}><option>Remote</option><option>Hybrid</option><option>On-site</option></select>{errors.location && <small>{errors.location.message}</small>}</label>
        <label>Salary Range (USD)<input type="number" {...register('salary')} />{errors.salary && <small>{errors.salary.message}</small>}</label>
        <label>Platform<select {...register('platform')}><option>LinkedIn</option><option>Referral</option><option>Company Site</option><option>Naukri</option></select>{errors.platform && <small>{errors.platform.message}</small>}</label>
        <label>Status<select {...register('status')}><option>Applied</option><option>Interview Scheduled</option><option>Offer Received</option><option>Rejected</option></select>{errors.status && <small>{errors.status.message}</small>}</label>
        <label>Applied Date<input type="date" {...register('appliedDate')} />{errors.appliedDate && <small>{errors.appliedDate.message}</small>}</label>
        <label>Interview Date<input type="date" {...register('interviewDate')} /></label>
        <label className="notes-field">Notes<textarea rows="4" {...register('notes')} />{errors.notes && <small>{errors.notes.message}</small>}</label>

        <button className="primary-btn" type="submit" disabled={isSubmitting}>
          {editing ? 'Update Application' : 'Add Application'}
        </button>
      </form>
    </section>
  )
}

export default AddApplication