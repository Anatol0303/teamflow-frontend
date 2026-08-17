import { useNavigate } from "react-router-dom";
import useTeamActionsAvailability
    from '../hooks/useTeamActionsAvailability';
import useMemberActionsAvailability
    from '../hooks/useMemberActionsAvailability';
import useAdministrationActionsAvailability
    from '../hooks/useAdministrationActionsAvailability';

export default function MainMenuPage() {
    const navigate = useNavigate();

    const {
        hasAnyTeamAction,
    } = useTeamActionsAvailability();

    const {
        hasAnyMemberAction,
    } = useMemberActionsAvailability();

    const {
        hasAnyAdministrationAction,
    } = useAdministrationActionsAvailability();

    return (
        <div>
            <h1>Main Menu</h1>
            <p>Choose what you want to manage.</p>

            <hr/>

            <div className="row">
                <div className="col-md-4 mb-4">
                    <div className="card h-100">
                <div className="card-body">
                    <h4 className="card-title">📁 Teams</h4>

                    <p className="card-text">
                        Manage your teams
                    </p>

                    <button
                        className="btn btn-primary"
                        onClick={() => navigate('/teams')}
                        disabled={!hasAnyTeamAction}
                    >
                        Open
                    </button>
                </div>
                    </div>
                </div>
                <div className="col-md-4 mb-4">
                    <div className="card h-100">
                <div className="card-body">
                    <h4 className="card-title">👥 Members</h4>

                    <p className="card-text">
                        Manage team members
                    </p>

                    <button
                        className="btn btn-primary"
                        onClick={() => navigate('/members')}
                        disabled={!hasAnyMemberAction}
                    >
                        Open
                    </button>
                </div>
                    </div>
                </div>
                <div className="col-md-4 mb-4">
                <div className="card h-100">
                <div className="card-body">
                    <h4 className="card-title">⚙ Administration</h4>

                    <p className="card-text">
                        Administrative actions
                    </p>

                    <button
                        className="btn btn-primary"
                        onClick={() => navigate('/administration')}
                        disabled={!hasAnyAdministrationAction}
                    >
                        Open
                    </button>
                </div>
                </div>
                </div>
            </div>
        </div>
    );
}