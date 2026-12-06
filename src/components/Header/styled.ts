import { ButtonBase } from '@mui/material'
import { styled } from '@mui/material/styles'
import { Link } from 'react-router'

import { pageGutterPx, pageMaxWidth } from '../PageColumn'

export const mobileNavMaxWidthPx = 880
// Logo is 40px. Bottom padding is 11px so this height, including the
// 1px border, matches the top of the Home item in the mobile menu.
export const mobileHeaderHeightPx = 64

export const StickyHeader = styled('header')(({ theme }) => ({
    position: 'sticky',
    top: 0,
    left: 0,
    width: '100%',
    boxSizing: 'border-box',
    flexShrink: 0,
    height: mobileHeaderHeightPx,
    backgroundColor: theme.palette.common.white,
    padding: '12px 0 11px',
    borderBottom: '1px solid rgba(0, 0, 0, 0.12)',
    zIndex: 1000,

    [`@media screen and (min-width: ${mobileNavMaxWidthPx + 1}px)`]: {
        height: 'auto',
        padding: '15px 0',
    },
}))

export const HeaderContent = styled('div')({
    maxWidth: pageMaxWidth,
    width: `calc(100% - ${pageGutterPx.xs * 2}px)`,
    minWidth: 0,
    margin: '0 auto',
    display: 'flex',
    alignItems: 'center',
    flexDirection: 'row',
    boxSizing: 'border-box',

    '@media screen and (min-width: 600px)': {
        width: `calc(100% - ${pageGutterPx.sm * 2}px)`,
    },
})

export const Brand = styled('div')({
    flex: 1,
    minWidth: 0,
    display: 'flex',
    alignItems: 'center',
})

export const HeaderTitle = styled('p')(({ theme }) => ({
    minWidth: 0,
    fontFamily: "'Raleway', sans-serif",
    fontSize: 20,
    fontWeight: 300,
    margin: 0,
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    color: theme.palette.primary.main,
    transition: 'color 0.2s ease-in-out',

    '@media screen and (max-width: 359px)': {
        fontSize: 17,
    },

    '@media screen and (min-width: 550px)': {
        fontSize: 24,
    },

    '@media screen and (min-width: 800px)': {
        fontSize: 28,
    },
}))

export const HeaderNav = styled('nav')({
    display: 'none',
    alignItems: 'center',

    [`@media screen and (min-width: ${mobileNavMaxWidthPx + 1}px)`]: {
        display: 'flex',
    },
})

export const MobileMenuSlot = styled('div')({
    display: 'block',
    flexShrink: 0,

    [`@media screen and (min-width: ${mobileNavMaxWidthPx + 1}px)`]: {
        display: 'none',
    },
})

export const HeaderLinkList = styled('ul')({
    display: 'flex',
    alignItems: 'center',
    listStyle: 'none',
    margin: 0,
    padding: 0,
})

export const HeaderLinks = styled('li')({
    margin: '0 30px 0 0',
    textAlign: 'right',
    fontWeight: 300,
    fontSize: 16,

    '&:last-child': {
        marginRight: 0,
    },

    '& a': {
        textDecoration: 'none',
        color: 'black',
        transition: 'color 0.2s ease-in-out',

        '&:hover': {
            color: '#666',
        },
    },
})

export const MonogramImage = styled('img')({
    height: 40,
    width: 40,
    objectFit: 'contain',
    transition: 'transform 0.2s ease-in-out',

    [`@media screen and (min-width: ${mobileNavMaxWidthPx + 1}px)`]: {
        height: 60,
        width: 60,
    },
})

export const BrandLink = styled(Link)(({ theme }) => ({
    display: 'inline-flex',
    alignItems: 'center',
    gap: 12,
    minWidth: 0,
    maxWidth: '100%',
    textDecoration: 'none',
    color: 'inherit',

    '&:hover img': {
        transform: 'scale(1.05)',
    },

    [`&:hover .header-title`]: {
        color: theme.palette.primary.light,
    },
}))

export const MenuButton = styled(ButtonBase)({
    width: 40,
    height: 40,
    padding: 0,
    border: 0,
    flexShrink: 0,
    color: 'rgba(0, 0, 0, 0.87)',
})
