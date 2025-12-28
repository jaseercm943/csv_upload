import Stack from "./Stack";


const Table = ({ title, columns, data }) => {
  return (
    <Stack spacing="15px">
      <h2 className="text-xl font-bold underline">{title}</h2>

      <table border="" cellPadding="10" cellSpacing="10" width="100%" className="w-full" >
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col} className="border-2 text-center py-1">{col}</th>
            ))}
          </tr>
        </thead>

        <tbody>
          {data.map((row) => (
            <tr key={row.id}>
              {columns.map((col) => (
                <td key={col} className="border text-center">{row[col]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </Stack>
  );
};

export default Table;
