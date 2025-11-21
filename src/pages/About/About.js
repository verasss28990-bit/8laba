import React from 'react';
import { Container, Typography, Paper, Box, Avatar, Chip, Grid, useTheme, useMediaQuery,} from '@mui/material';
import CodeIcon from '@mui/icons-material/Code';
import SchoolIcon from '@mui/icons-material/School';
import WorkIcon from '@mui/icons-material/Work';
import PersonIcon from '@mui/icons-material/Person';
import './About.css';
const About = () => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
    const skills = ['JavaScript', 'React', 'Material-UI', 'HTML/CSS', 'Node.js', 'Git'];
    const education = ['Высшее образование', 'Самостоятельное обучение'];
    return (
        <Container maxWidth="md" className="about-container">
            <Box className="about-header">
                <Typography variant={isMobile ? "h4" : "h3"} component="h1" className="about-title">О себе</Typography>
            </Box>
            <Paper elevation={3} className="about-paper">
                <Box className="profile-section">
                    <Box className={isMobile ? "profile-mobile" : "profile-desktop"}>
                        <Avatar className="profile-avatar"
                        sx={{width: isMobile ? 80 : 120, height: isMobile ? 80 : 120, backgroundColor: '#1976d2'}}>
                            <PersonIcon sx={{fontSize: isMobile ? 40 : 60}} />
                        </Avatar>
                        <Box className="profile-info">
                            <Typography variant={isMobile ? "h5" : "h4"} className="profile-name">Вера Гришина</Typography>
                            <Typography variant={isMobile ? "body1" : "h6"} className="profile-position">Студентка 3 курса</Typography>
                            <Typography variant="body1" className="profile-bio">Направление: прикладная математика и информатика</Typography>
                        </Box>
                    </Box>
                </Box>
                <Grid container spacing={4} className="info-grid">
                    <Grid item xs={12} md={6}>
                        <Box className="info-section">
                            <Box className="section-header">
                                <CodeIcon className="section-icon" />
                                <Typography variant="h6" className="section-title">Навыки</Typography>
                            </Box>
                            <Box className="skills-container">
                                {skills.map((skill, index) => (
                                    <Chip key={index} label={skill} color="primary" variant="outlined" className="skill-chip" />
                                ))}
                            </Box>
                        </Box>
                    </Grid>
                    <Grid item xs={12} md={6}>
                        <Box className="info-section">
                            <Box className="section-header">
                                <SchoolIcon className="section-icon" />
                                <Typography variant="h6" className="section-title">Образование</Typography>
                            </Box>
                            <Box className="education-list">
                                {education.map((item, index) => (
                                    <Typography key={index} variant="body2" className="education-item">• {item}</Typography>
                                ))}
                            </Box>
                        </Box>
                    </Grid>
                    <Grid item xs={12}>
                        <Box className="info-section">
                            <Box className="section-header">
                                <WorkIcon className="section-icon" />
                                <Typography variant="h6" className="section-title">Опыт работы</Typography>
                            </Box>
                            <Typography variant="body1" className="experience-description">Нет</Typography>
                        </Box>
                    </Grid>
                </Grid>
            </Paper>
        </Container>
    );
};
export default About;