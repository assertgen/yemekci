import { Typography, Box } from '@mui/material';

export default function MenuPage() {
  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom>
        Menü
      </Typography>
      <Typography color="text.secondary">
        Ürünler burada listelenecek...
      </Typography>
    </Box>
  );
}
