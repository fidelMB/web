import './App.css'
import DataTable from './components/DataTable'
import { Typography } from '@mui/material'

function App() {

  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      maxWidth: '100%', 
      alignItems: 'center', 
      justifyContent:'center' 
    }}>
      <Typography 
        sx={{padding: '16px'}} 
        variant='h3'
      >
        Crud de Países
      </Typography>
      <DataTable/>
    </div>
  )
}

export default App
