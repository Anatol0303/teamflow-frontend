import { useNavigate } from 'react-router-dom';
import useAdministrationActionsAvailability
    from '../hooks/useAdministrationActionsAvailability';

function AdministrationPage() {
    const navigate = useNavigate();

    const {
        canTransferOwnership,
    } = useAdministrationActionsAvailability();

    return (
        <div>

            <h2 className="mb-2">
                Administration
            </h2>

            <p className="text-muted mb-4">
                Administrative actions.
            </p>

            <div className="d-grid gap-3">

                <button
                    className="btn btn-primary"
                    disabled={!canTransferOwnership}
                    onClick={() =>
                        navigate('/teams/transfer-ownership')
                    }
                >
                    Transfer Ownership
                </button>

                <button
                    className="btn btn-primary"
                    disabled={!canTransferOwnership}
                    onClick={() =>
                        navigate('/teams/transfer-ownership-and-leave')
                    }
                >
                    Transfer Ownership & Leave
                </button>

            </div>
            <div className="d-flex justify-content-end mt-4">

                <button
                    className="btn btn-outline-primary"
                    onClick={() => navigate('/main-menu')}
                >
                    Back to Main Menu
                </button>

            </div>
        </div>
    );
}

export default AdministrationPage;