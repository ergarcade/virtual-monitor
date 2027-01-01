const el = sel => document.querySelector(sel);

// Unlike the example app's per-event-type cards, this is a fixed screen
// layout (mimicking the PM5's own display), so each data event just fills in
// whichever of its slots it carries.
const cbMessage = (event) => {
    for (const [slot, keys] of Object.entries(SLOTS)) {
        const hit = pickSlot(event.data, keys);
        if (!hit) continue;
        const [key, value] = hit;
        // ergMachineType is only relevant to pace's printable (bike vs
        // rower/ski pace unit) -- harmless for every other slot, which
        // ignores the extra arg. BLE's additional-status conveniently
        // bundles it alongside currentPace in the same event.
        el(`#slot-${slot}`).textContent = pm5fields[key].printable(value, event.data.ergMachineType);
    }

    if ('workoutType' in event.data) {
        el('#workout-type').textContent = pm5fields.workoutType.printable(event.data.workoutType);
    }
    if ('workoutState' in event.data) {
        el('#workout-state').textContent = pm5fields.workoutState.printable(event.data.workoutState);
    }
};

document.addEventListener('DOMContentLoaded', () => {
    createAppShell({
        name: 'virtual-monitor',
        readout: false,     // the screen shows these numbers itself
        theme: true,
        on: { message: cbMessage },
    });
});
