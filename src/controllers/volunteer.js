import { addVolunteer, removeVolunteer } from '../models/volunteer.js';

const processAddVolunteer = async (req, res) => {
    try {
        const projectId = req.params.projectId;
        const userId = req.session.user.user_id;

        await addVolunteer(userId, projectId);

        if (req.flash) req.flash('success', 'You are now volunteering for this project!');
        res.redirect(`/project/${projectId}`);
    } catch (error) {
        console.error('Error adding volunteer:', error);
        if (req.flash) req.flash('error', 'Could not sign up as a volunteer.');
        res.redirect(`/project/${projectId}`);
    }
};

const processRemoveVolunteer = async (req, res) => {
    try {
        const projectId = req.params.projectId;
        const userId = req.session.user.user_id;

        await removeVolunteer(userId, projectId);

        if (req.flash) req.flash('success', 'You have been removed as a volunteer.');

        // Redirect to dashboard if coming from there, otherwise redirect to project details
        const redirectUrl = req.body.redirectTo === 'dashboard' ? '/dashboard' : `/project/${projectId}`;
        res.redirect(redirectUrl);
    } catch (error) {
        console.error('Error removing volunteer:', error);
        res.redirect('/dashboard');
    }
};

export { processAddVolunteer, processRemoveVolunteer };