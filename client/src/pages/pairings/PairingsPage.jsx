import DashboardLayout from "../../components/layout/DashboardLayout";
import PairingsTable from "../../components/pairings/PairingsTable";

function PairingsPage(){

    return(

        <DashboardLayout title="Pairings">
            <PairingsTable/>
        </DashboardLayout>
    );
}

export default PairingsPage;