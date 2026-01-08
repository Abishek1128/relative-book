import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'; // Assuming you use Dayjs

export default function BasicDatePicker({ value, onChange }) {
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <DatePicker
        label="Date of Birth"
        value={value}
        onChange={onChange}
        // 👇 OLD WAY (Remove this line):
        // renderInput={(params) => <TextField {...params} />} 
        
        // 👇 NEW WAY (Add this line):
        slotProps={{ 
          textField: { 
            fullWidth: true, 
            variant: "outlined",
            error: false // Pass true if you want to show red border on error
          } 
        }}
      />
    </LocalizationProvider>
  );
}