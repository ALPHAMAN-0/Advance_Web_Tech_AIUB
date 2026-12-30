// TODO: write your own AIUB student ID here.
const STUDENT_NAME = 'Siam Hossain';
const STUDENT_ID = 'XX-XXXXX-X';

export default function AboutPage() {
  return (
    <>
      <h1 className="page-title">About</h1>
      <p className="muted">
        Product Inventory Dashboard is a Next.js app for the Advanced Web Technologies lab. It
        lists the products of an inventory and shows the details of each product.
      </p>

      <dl className="details">
        <dt>Name</dt>
        <dd>{STUDENT_NAME}</dd>
        <dt>ID</dt>
        <dd>{STUDENT_ID}</dd>
      </dl>
    </>
  );
}
