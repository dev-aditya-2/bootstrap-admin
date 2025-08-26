import CustomerFilters from "@/components/customers/CustomerFilters";
import CustomerGrid from "@/components/customers/CustomerGrid";

export default function CustomersPage() {
    return (
        <div>
            <div className="d-flex justify-content-between align-items-center border-bottom pb-2 mb-3">
                <h1 className="h2">Customers</h1>
                <button className="btn btn-sm btn-primary">+ Add Customer</button>
            </div>
            <CustomerFilters />
            <CustomerGrid />
        </div>
    );
}
