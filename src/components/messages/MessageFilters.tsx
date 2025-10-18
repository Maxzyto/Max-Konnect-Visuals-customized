
import React from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Calendar as CalendarIcon } from "lucide-react";
import { format } from "date-fns";

interface FilterState {
  search: string;
  dateRange: { start: Date | null; end: Date | null };
  sender: string;
  mediaType: string;
}

interface MessageFiltersProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
}

const MessageFilters: React.FC<MessageFiltersProps> = ({ filters, onFiltersChange }) => {
  const updateFilter = (key: keyof FilterState, value: any) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  return (
    <div className="space-y-4 p-4 bg-gray-50 rounded-lg">
      {/* Date Range Filter */}
      <div className="space-y-2">
        <label className="text-sm font-medium">Date Range</label>
        <div className="flex gap-2">
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" size="sm" className="flex-1 justify-start text-left font-normal">
                <CalendarIcon className="mr-2 h-4 w-4" />
                {filters.dateRange.start ? format(filters.dateRange.start, "MMM dd") : "Start date"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={filters.dateRange.start || undefined}
                onSelect={(date) => updateFilter('dateRange', { ...filters.dateRange, start: date || null })}
                initialFocus
              />
            </PopoverContent>
          </Popover>
          
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" size="sm" className="flex-1 justify-start text-left font-normal">
                <CalendarIcon className="mr-2 h-4 w-4" />
                {filters.dateRange.end ? format(filters.dateRange.end, "MMM dd") : "End date"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={filters.dateRange.end || undefined}
                onSelect={(date) => updateFilter('dateRange', { ...filters.dateRange, end: date || null })}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>
      </div>

      {/* Media Type Filter */}
      <div className="space-y-2">
        <label className="text-sm font-medium">Media Type</label>
        <Select value={filters.mediaType} onValueChange={(value) => updateFilter('mediaType', value)}>
          <SelectTrigger>
            <SelectValue placeholder="All media types" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Messages</SelectItem>
            <SelectItem value="with-media">With Attachments</SelectItem>
            <SelectItem value="images">Images Only</SelectItem>
            <SelectItem value="documents">Documents Only</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Clear Filters */}
      <Button
        variant="outline"
        size="sm"
        onClick={() => onFiltersChange({
          search: "",
          dateRange: { start: null, end: null },
          sender: "all",
          mediaType: "all"
        })}
        className="w-full"
      >
        Clear All Filters
      </Button>
    </div>
  );
};

export default MessageFilters;
