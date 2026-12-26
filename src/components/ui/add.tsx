import { styled } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';

interface StyledButtonProps {
  mobile?: boolean;
}

const StyledButton = styled('div')<StyledButtonProps>(({ theme, mobile }) => ({
  backgroundColor: mobile ? '#BF0401' : theme.palette.common.black, // Mobile-specific BG color
  color: theme.palette.common.white,
  width: '80px',
  height: '34.24px',
  borderRadius: '30px',
  padding: '10px 40px',
  fontSize: '9.49px',
  fontWeight: 'bold',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  textTransform: 'none',
  boxShadow: theme.shadows[2],
  cursor: 'pointer',
  '&:hover': {
    backgroundColor: mobile ? '#1f1f1f' : theme.palette.grey[800], //mobile
  },
}));

const AddButton = ({ mobile = false }: StyledButtonProps) => {
  return (
    <StyledButton mobile={mobile} className="align-middle">
      <AddIcon
        sx={{
          border: '0px solid transparent',
          borderRadius: '30px',
          backgroundColor: 'white',
          marginRight: '8px',
          color: mobile ? "#BF0401" : 'black',
          width: '14px',
          height: '14px',
          transform: 'none !important',
        }}
      />
      Add
    </StyledButton>
  );
};

export default AddButton;
