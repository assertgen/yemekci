import { Typography, Box } from '@mui/material';

export default function ProfilePage() {
  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom>
        Profilim
      </Typography>
      <Typography color="text.secondary">
        Kullanıcı profil bilgileri burada görünecek...
      </Typography>
    </Box>
  );
}
