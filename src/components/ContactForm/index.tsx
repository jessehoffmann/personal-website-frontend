import React, { useState } from 'react'
import { TextField, Button, Box, Alert } from '@mui/material'
import SendIcon from '@mui/icons-material/Send'

type FieldName = 'name' | 'email' | 'message'
type FieldErrors = Partial<Record<FieldName, string>>
type FormStatus = '' | 'SUBMITTING' | 'SUCCESS' | 'ERROR'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const ContactForm = () => {
    const [status, setStatus] = useState<FormStatus>('')
    const [errors, setErrors] = useState<FieldErrors>({})

    const clearError = (field: FieldName) => {
        setErrors((current) =>
            current[field] ? { ...current, [field]: undefined } : current
        )
    }

    const submitForm = async (ev: React.FormEvent) => {
        ev.preventDefault()
        if (status === 'SUBMITTING' || status === 'SUCCESS') return

        const form = ev.target as HTMLFormElement
        const data = new FormData(form)
        const name = String(data.get('name') || '').trim()
        const email = String(data.get('email') || '').trim()
        const message = String(data.get('message') || '').trim()
        const nextErrors: FieldErrors = {}

        if (!name) nextErrors.name = 'Enter your name'
        if (!email) nextErrors.email = 'Enter your email'
        else if (!emailPattern.test(email))
            nextErrors.email = 'Enter a valid email'
        if (!message) nextErrors.message = 'Enter a message'

        setErrors(nextErrors)
        if (Object.keys(nextErrors).length > 0) return

        setStatus('SUBMITTING')
        try {
            const response = await fetch(form.action, {
                method: 'POST',
                body: data,
                headers: { Accept: 'application/json' },
            })
            if (response.ok) {
                setStatus('SUCCESS')
                form.reset()
            } else {
                setStatus('ERROR')
            }
        } catch {
            setStatus('ERROR')
        }
    }

    const fieldsDisabled = status === 'SUCCESS' || status === 'SUBMITTING'

    return (
        <form
            onSubmit={submitForm}
            action='https://formspree.io/mzbavqpp'
            method='POST'
            noValidate
        >
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 2,
                    textIndent: 0,
                }}
            >
                <Box
                    component='input'
                    type='text'
                    name='_gotcha'
                    tabIndex={-1}
                    autoComplete='off'
                    aria-hidden='true'
                    sx={{ display: 'none' }}
                />
                <TextField
                    disabled={fieldsDisabled}
                    name='name'
                    label='Name'
                    variant='outlined'
                    fullWidth
                    error={Boolean(errors.name)}
                    helperText={errors.name}
                    onChange={() => clearError('name')}
                />

                <TextField
                    disabled={fieldsDisabled}
                    name='email'
                    label='Email'
                    type='email'
                    variant='outlined'
                    fullWidth
                    error={Boolean(errors.email)}
                    helperText={errors.email}
                    onChange={() => clearError('email')}
                />

                <TextField
                    disabled={fieldsDisabled}
                    name='message'
                    label='Message'
                    multiline
                    rows={4}
                    variant='outlined'
                    fullWidth
                    error={Boolean(errors.message)}
                    helperText={errors.message}
                    onChange={() => clearError('message')}
                />

                {status === 'SUCCESS' ? (
                    <Alert severity='success'>Thanks for your message!</Alert>
                ) : (
                    <Button
                        type='submit'
                        variant='contained'
                        color='primary'
                        size='large'
                        disabled={status === 'SUBMITTING'}
                        endIcon={
                            status === 'SUBMITTING' ? undefined : <SendIcon />
                        }
                        sx={{
                            width: { xs: '100%', sm: 'auto' },
                            alignSelf: { xs: 'stretch', sm: 'flex-start' },
                        }}
                    >
                        {status === 'SUBMITTING'
                            ? 'Sending...'
                            : 'Send message'}
                    </Button>
                )}

                {status === 'ERROR' && (
                    <Alert severity='error'>
                        Oops! There was an error sending your message.
                    </Alert>
                )}
            </Box>
        </form>
    )
}

export default ContactForm
