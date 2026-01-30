import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

export default function DateRangePicker({
    startDate,
    endDate,
    setStartDate,
    setEndDate,
}) {
    return (
        <>
            <div className="datepicker-wrapper">
                <DatePicker
                    selected={startDate}
                    onChange={(date) => setStartDate(date)}
                    selectsStart
                    startDate={startDate}
                    endDate={endDate}
                    placeholderText="Start Date"
                    dateFormat="dd/MM/yyyy"
                    isClearable
                    className="me-2"
                    popperPlacement="bottom-start"
                    popperContainer={({ children }) => (
                        <div className="datepicker-popper">{children}</div>
                    )}
                />
            </div>

            <span className="px-3">-</span>

            <div className="datepicker-wrapper">
                <DatePicker
                    selected={endDate}
                    onChange={(date) => setEndDate(date)}
                    selectsEnd
                    startDate={startDate}
                    endDate={endDate}
                    minDate={startDate}
                    placeholderText="End Date"
                    dateFormat="dd/MM/yyyy"
                    isClearable
                    className="me-2"
                    popperPlacement="bottom-start"
                    popperContainer={({ children }) => (
                        <div className="datepicker-popper">{children}</div>
                    )}
                />
            </div>

        </>
    );
}
