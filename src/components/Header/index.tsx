import React from 'react'
import { Link, useLocation } from 'react-router'
import { useTheme } from '@mui/material/styles'

//Assets
import Logo from '../../static/img/jth-monogram.png'
import MobileMenu from './MobileMenu'
import {
    Brand,
    BrandLink,
    HeaderContent,
    HeaderLinkList,
    HeaderLinks,
    HeaderNav,
    HeaderTitle,
    MobileMenuSlot,
    MonogramImage,
    StickyHeader,
} from './styled'

const navLinks = [
    { label: 'About', to: '/about' },
    { label: 'Experience', to: '/experience' },
    { label: 'Skills', to: '/skills' },
    { label: 'Photography', to: '/photography' },
    { label: 'Contact', to: '/contact' },
]

const Header: React.FC = () => {
    const theme = useTheme()
    const location = useLocation()
    return (
        <StickyHeader>
            <HeaderContent>
                <Brand>
                    <BrandLink to='/'>
                        <MonogramImage src={Logo} alt='' />
                        <HeaderTitle className='header-title'>
                            Jesse Thomas Hoffmann
                        </HeaderTitle>
                    </BrandLink>
                </Brand>

                <MobileMenuSlot>
                    <MobileMenu />
                </MobileMenuSlot>

                <HeaderNav aria-label='Primary'>
                    <HeaderLinkList>
                        {navLinks.map((item) => {
                            const active = location.pathname === item.to
                            return (
                                <HeaderLinks key={item.to}>
                                    <Link
                                        to={item.to}
                                        aria-current={
                                            active ? 'page' : undefined
                                        }
                                        style={
                                            active
                                                ? {
                                                      fontWeight: 600,
                                                      borderBottom: `2px solid ${theme.palette.primary.main}`,
                                                  }
                                                : undefined
                                        }
                                    >
                                        {item.label}
                                    </Link>
                                </HeaderLinks>
                            )
                        })}
                    </HeaderLinkList>
                </HeaderNav>
            </HeaderContent>
        </StickyHeader>
    )
}

export default Header
