import React from 'react'
import { Link as RouterLink } from 'react-router'
import {
    Box,
    Button,
    Card,
    CardActionArea,
    Divider,
    Stack,
    Typography,
} from '@mui/material'

import BackgroundLandscape from '../../static/img/photography/fjallabak.webp'
import { fjallabakPreview } from '../../static/img/previews'
import PageColumn from '../PageColumn'
import ProgressiveBackground from '../common/ProgressiveBackground'
import SectionHeading from '../SectionHeading'
import { exploreLinks, hero } from './data'

const Home = () => {
    return (
        <main>
            <ProgressiveBackground
                component='section'
                image={BackgroundLandscape}
                preview={fjallabakPreview}
                imagePosition='center 32%'
                sx={{
                    minHeight: { xs: 480, sm: 600 },
                    display: 'flex',
                    alignItems: 'center',
                }}
            >
                <Box
                    sx={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        bgcolor: 'rgba(8, 22, 30, 0.6)',
                    }}
                />
                <PageColumn
                    sx={{
                        position: 'relative',
                        pt: 9,
                        pb: 9,
                    }}
                >
                    <Stack spacing={2.75} sx={{ color: 'common.white' }}>
                        <Typography variant='overline' color='inherit'>
                            {hero.eyebrow}
                        </Typography>
                        <Typography
                            variant='h1'
                            color='inherit'
                            sx={{ maxWidth: '100%' }}
                        >
                            {hero.headline.map((line) => (
                                <Box
                                    component='span'
                                    key={line}
                                    sx={{ display: 'block' }}
                                >
                                    {line}
                                </Box>
                            ))}
                        </Typography>
                        <Stack
                            spacing={1.5}
                            sx={{ maxWidth: { xs: '100%', md: 620 } }}
                        >
                            {hero.intro.map((paragraph) => (
                                <Typography
                                    key={paragraph}
                                    variant='body1'
                                    color='inherit'
                                >
                                    {paragraph}
                                </Typography>
                            ))}
                        </Stack>
                        <Typography
                            variant='body2'
                            color='inherit'
                            sx={{ opacity: 0.8, letterSpacing: '0.02em' }}
                        >
                            {hero.summary}
                        </Typography>
                        <Stack
                            direction='row'
                            useFlexGap
                            spacing={1.75}
                            sx={{ flexWrap: 'wrap', pt: 1.25 }}
                        >
                            <Button
                                component={RouterLink}
                                to='/experience'
                                variant='contained'
                                size='large'
                                sx={{
                                    bgcolor: 'common.white',
                                    color: 'common.black',
                                    '&:hover': { bgcolor: 'grey.100' },
                                }}
                            >
                                See my experience
                            </Button>
                            <Button
                                component={RouterLink}
                                to='/contact'
                                variant='outlined'
                                size='large'
                                sx={{
                                    color: 'common.white',
                                    borderColor: 'common.white',
                                    '&:hover': {
                                        borderColor: 'common.white',
                                        bgcolor: 'rgba(255, 255, 255, 0.08)',
                                    },
                                }}
                            >
                                Get in touch
                            </Button>
                        </Stack>
                    </Stack>
                </PageColumn>
            </ProgressiveBackground>

            <PageColumn sx={{ pt: { xs: 5, sm: 7 }, pb: 2 }}>
                <Stack spacing={7}>
                    <Box component='section'>
                        <SectionHeading>Explore</SectionHeading>
                        <Stack
                            direction='row'
                            useFlexGap
                            spacing={3}
                            sx={{ flexWrap: 'wrap' }}
                        >
                            {exploreLinks.map((item) => (
                                <Card
                                    key={item.to}
                                    sx={{
                                        flex: '1 1 260px',
                                        overflow: 'hidden',
                                        display: 'flex',
                                    }}
                                >
                                    <CardActionArea
                                        component={RouterLink}
                                        to={item.to}
                                        sx={{
                                            display: 'flex',
                                            flexDirection: 'column',
                                            alignItems: 'stretch',
                                            justifyContent: 'flex-start',
                                        }}
                                    >
                                        <Box
                                            component='img'
                                            src={item.image}
                                            alt={item.alt}
                                            loading='lazy'
                                            sx={{
                                                width: '100%',
                                                height: 180,
                                                objectFit: 'cover',
                                                objectPosition:
                                                    item.imagePosition,
                                            }}
                                        />
                                        <Divider />
                                        <Stack spacing={1} sx={{ p: 2.5 }}>
                                            <Typography
                                                variant='h5'
                                                component='h3'
                                            >
                                                {item.title}
                                            </Typography>
                                            <Typography
                                                variant='body2'
                                                color='text.secondary'
                                            >
                                                {item.description}
                                            </Typography>
                                            <Typography
                                                variant='body2'
                                                color='primary'
                                                sx={{ pt: 0.5 }}
                                            >
                                                {item.linkLabel}
                                            </Typography>
                                        </Stack>
                                    </CardActionArea>
                                </Card>
                            ))}
                        </Stack>
                    </Box>
                    <Stack
                        direction={{ xs: 'column', sm: 'row' }}
                        useFlexGap
                        spacing={{ xs: 1.5, sm: 1.75 }}
                        sx={{
                            alignItems: { xs: 'stretch', sm: 'center' },
                            justifyContent: { sm: 'center' },
                        }}
                    >
                        <Button
                            component={RouterLink}
                            to='/skills'
                            variant='contained'
                            size='large'
                            sx={{ width: { xs: '100%', sm: 'auto' } }}
                        >
                            See my skills
                        </Button>
                        <Button
                            component={RouterLink}
                            to='/contact'
                            variant='outlined'
                            size='large'
                            sx={{
                                width: { xs: '100%', sm: 'auto' },
                                color: 'text.primary',
                                borderColor: 'text.primary',
                            }}
                        >
                            Get in touch
                        </Button>
                    </Stack>
                </Stack>
            </PageColumn>
        </main>
    )
}

export default Home
