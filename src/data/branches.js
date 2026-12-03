/*
 * BRANCH INFORMATION — both branches are operational and share the same working hours.
 */
export const branches = {
  dilsukhnagar: {
    id: 'Dilsukhnagar', // also the value used in the enquiry form
    name: 'Dilsukhnagar',
    status: 'open',
    address: {
      line: 'Bhavani Nagar, Santhoshi Matha Temple Lane, near Dilsukhnagar Metro Station',
      city: 'Hyderabad',
      postalCode: '500060',
      full: 'Bhavani Nagar, Santhoshi Matha Temple Lane, near Dilsukhnagar Metro Station, Hyderabad – 500060'
    },
    hours: 'Monday to Friday, 10:00 am – 5:00 pm',
    hoursShort: 'Mon–Fri, 10 am – 5 pm',
    mapsUrl: 'https://maps.app.goo.gl/aupRnxskG684sqM86'
  },
  boduppal: {
    id: 'Boduppal',
    name: 'Boduppal',
    status: 'open',
    address: {full: 'Boduppal, Hyderabad', city: 'Hyderabad'},
    hours: 'Monday to Friday, 10:00 am – 5:00 pm',
    hoursShort: 'Mon–Fri, 10 am – 5 pm',
    mapsUrl: null // add the Boduppal Google Maps link here when available
  }
};

export const branchOptions = [branches.dilsukhnagar.id, branches.boduppal.id];
