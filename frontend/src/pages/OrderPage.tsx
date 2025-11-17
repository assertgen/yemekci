import { Typography, Box } from '@mui/material';

export default function OrderPage() {
  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom>
        Siparişlerim
      </Typography>
      <Typography color="text.secondary">
        Sipariş geçmişiniz burada görünecek...
      </Typography>
    </Box>
  );
}
