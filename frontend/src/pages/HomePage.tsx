import { Typography, Box, Button, Container } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

export default function HomePage() {
  return (
    <Container maxWidth="md">
      <Box sx={{ textAlign: 'center', mt: 8 }}>
        <Typography variant="h2" component="h1" gutterBottom>
          Yemekçi'ye Hoş Geldiniz
        </Typography>
        <Typography variant="h5" color="text.secondary" paragraph>
          Lezzetli yemeklerinizi online sipariş edin!
        </Typography>
        <Box sx={{ mt: 4, display: 'flex', gap: 2, justifyContent: 'center' }}>
          <Button
            variant="contained"
            size="large"
            component={RouterLink}
            to="/menu"
          >
            Menüyü Görüntüle
          </Button>
          <Button
            variant="outlined"
            size="large"
            component={RouterLink}
            to="/register"
          >
            Kayıt Ol
          </Button>
        </Box>
      </Box>
    </Container>
  );
}
