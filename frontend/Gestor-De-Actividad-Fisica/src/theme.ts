import {createTheme} from '@mui/material/styles'

const theme = createTheme({
    palette: {
        primary: {
            main: '#1a56db',
            light: '#3b82f6',
            dark: '#1e40af',
            contrastText: '#ffffff',
        },
        secondary: {
            main: '#7c3aed',
            light: '#a78bfa',
            dark: '#5b21b6',
            contrastText: '#ffffff',
        },
        background: {
            default: '#f8fafc',
            paper: '#ffffff',
        },
        text: {
            primary: '#0f172a',
            secondary: '#475569',
        },
        divider: '#e2e8f0',
        success: {
            main: '#10b981',
        },
        warning: {
            main: '#f59e0b',
        },
        error: {
            main: '#ef4444',
        },
    },
    typography: {
        fontFamily: '"Inter", "Segoe UI", system-ui, sans-serif',
        h1: { fontWeight: 800, letterSpacing: '-0.025em'},
        h2: { fontWeight: 700, letterSpacing: '-0.02em'},
        h3: { fontWeight: 700, letterSpacing: '-0.015em'},
        h4: { fontWeight: 700, letterSpacing: '-0.01em'},
        h5: { fontWeight: 600},
        h6: { fontWeight: 600},
        subtitle1: {fontWeight: 500, lineHeight: 1.6},
        body1: {lineHeight: 1.7},
        body2: {lineHeight: 1.6},
        button: {fontWeight: 600, textTransform: 'none', letterSpacing: '0.01em'},
    },
    shape: {
        borderRadius: 10,
    },
    components: {
        MuiButton: {
            defaultProps: {disableElevation: true},
            styleOverrides: {
                root: {
                    borderRadius: 8,
                    padding: '8px 18px',
                    '&:MuiButton-ContainedPrimary:hover': {
                        backgroundColor: '#1e40af',
                    },
                },
            },
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    borderRadius: 12,
                    boxShadow: '0 1px 3px rgba(0,0,0,0.006), 0 1px 2px rgba(0,0,0,0.04)',
                    transition: 'box-shadow 0.2s ease, transform 0.2s ease',
                    '&:hover': {
                        boxShadow: '0 4px 12px rgba(0,0,0,0.10)',
                        transform: 'translateY(-2px)',
                    },
                },
            },
        },
        MuiChip: {
            styleOverrides: {
                root: {fontWeight: 600, borderRadius: 6},
            },
        },
        MuiAppBar: {
            styleOverrides: {
                root: {boxShadow: '0 1px 3px rgba(0,0,0,0.08)'},
            },
        },
    },
})

export default theme