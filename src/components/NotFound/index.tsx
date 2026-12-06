import { Button, Stack, Typography } from '@mui/material'
import { Link as RouterLink } from 'react-router'

import PageColumn from '../PageColumn'

const NotFound = () => {
    return (
        <main>
            <PageColumn sx={{ pt: { xs: 8, sm: 12 }, pb: 4 }}>
                <Stack
                    spacing={2.5}
                    sx={{
                        alignItems: 'flex-start',
                        maxWidth: 480,
                    }}
                >
                    <Typography
                        component='h1'
                        sx={{
                            fontWeight: 300,
                            fontSize: { xs: 32, sm: 40 },
                            lineHeight: 1.15,
                        }}
                    >
                        Page not found
                    </Typography>
                    <Typography variant='body1' color='text.secondary'>
                        That page doesn&apos;t exist, or the link may be out of
                        date.
                    </Typography>
                    <Button
                        component={RouterLink}
                        to='/'
                        variant='contained'
                        size='large'
                    >
                        Back to home
                    </Button>
                </Stack>
            </PageColumn>
        </main>
    )
}

export default NotFound
