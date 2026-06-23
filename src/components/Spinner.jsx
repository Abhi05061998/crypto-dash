import { DNA } from "react-loader-spinner";
const wrapperStyle = {
	display: "block",
	margin: "0 auto",
};
const Spinner = ({ height = "80", width = "80" }) => {
	return (
		<div>
			<DNA
				visible={true}
				height={height}
				width={width}
				ariaLabel="dna-loading"
				wrapperStyle={wrapperStyle}
			/>
		</div>
	);
};

export default Spinner;
