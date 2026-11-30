// Shared flag for the tab-close confirmation.
// When `allowed` is true, closing / leaving the page happens without the "Leave site?" prompt
// (e.g. redirecting to payment, following a link, or after the visitor chose "Leave for Later").
const guard = { allowed: false };

export const allowLeave = () => {
  guard.allowed = true;
};

export const isLeaveAllowed = () => guard.allowed;
