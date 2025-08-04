import { useState, useEffect } from "react";
import Header from '../components/Header';
import { Box, Typography, Button } from '@mui/material';
import Invoices from '../components/Invoices';
import AddInvoice from "../components/AddInvoice";
import { getAllInvoices, deleteInvoice, type Invoice } from "../services/api";

const Home = () => {
    const [invoices, setInvoices] = useState<Invoice[]>([]);
    const [addInvoice, setAddInvoice] = useState(false);

    useEffect(() => {
        const getData = async () => {
            try {
                const response = await getAllInvoices();
                response && setInvoices(response); // ✅ Since response is Invoice[]
            } catch (error) {
                console.error("Failed to fetch invoices", error);
            }
        };
        getData();
    }, [addInvoice]);

    const removeInvoice = async (id: number | string) => {
        const isDeleted = await deleteInvoice(id);
        if (isDeleted) {
            const updatedInvoices = invoices.filter(invoice => invoice.id !== id);
            setInvoices(updatedInvoices);
        }
    };

    const toggleInvoice = () => {
        setAddInvoice(true);
    };

    return (
        <>
            <Header />
            <Box style={{ margin: 20 }}>
                <Typography variant="h4">Pending Invoices</Typography>

                {!addInvoice && (
                    <Button 
                        variant="contained" 
                        onClick={toggleInvoice}
                        style={{ marginTop: 15 }}
                    >
                        Add Invoice
                    </Button>
                )}

                {addInvoice && <AddInvoice setAddInvoice={setAddInvoice} />}

                <Box>
                    <Invoices 
                        removeInvoice={removeInvoice}
                        invoices={invoices}
                    />
                </Box>
            </Box>
        </>
    );
};

export default Home;
