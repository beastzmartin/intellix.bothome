import { company } from './config';

export function CompanyDetails() {
  return (
    <div className="company-details">
      <div className="company-identity">
        <span>IntellixBot by <a href={company.website}>{company.name}</a></span>
        <span>LLPIN {company.llpin}</span>
      </div>
      <address>
        <strong>Registered office</strong>
        <span>{company.registeredAddress}</span>
      </address>
    </div>
  );
}
