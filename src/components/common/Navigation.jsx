"use client";

import CalculateOutlinedIcon from "@mui/icons-material/CalculateOutlined";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import CloseIcon from "@mui/icons-material/Close";
import EventOutlinedIcon from "@mui/icons-material/EventOutlined";
import HelpOutlineOutlinedIcon from "@mui/icons-material/HelpOutlineOutlined";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";

import {
  Box,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography
} from "@mui/material";

import Link from "next/link";

export default function Navigation({ open, onClose }) {
  const menuItems = [
    {
      label: "Home",
      href: "/",
      icon: <HomeOutlinedIcon />
    },
    {
      label: "Learn",
      href: "/learn",
      icon: <MenuBookOutlinedIcon />
    },
    {
      label: "Cost Calculator",
      href: "/cost-calculator",
      icon: <CalculateOutlinedIcon />
    },
    {
      label: "Events",
      href: "/events",
      icon: <EventOutlinedIcon />
    },
    {
      label: "Myths & Rumors",
      href: "/myths-rumors",
      icon: <HelpOutlineOutlinedIcon />
    }
  ];

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      sx={{
        "& .MuiDrawer-paper": {
          width: {
            xs: "100%",
            sm: 360
          },
          boxSizing: "border-box",
          p: {
            xs: 2.5,
            sm: 3
          },
          borderRadius: {
            xs: 0,
            sm: "24px 0 0 24px"
          }
        }
      }}
    >
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3
        }}
      >
        <Typography
          variant="h5"
          fontWeight="bold"
          sx={{
            color: "#1b4332"
          }}
        >
          Menu
        </Typography>

        <IconButton
          onClick={onClose}
          sx={{
            color: "#1b4332"
          }}
        >
          <CloseIcon />
        </IconButton>
      </Box>

      {/* Menu Items */}
      <List disablePadding>
        {menuItems.map((item) => (
          <ListItem
            key={item.label}
            disablePadding
            sx={{
              mb: 1
            }}
          >
            <ListItemButton
              component={Link}
              href={item.href}
              onClick={onClose}
              sx={{
                borderRadius: 2,
                px: 1.5,
                py: 1.25,

                "&:hover": {
                  bgcolor: "#edf5f8"
                }
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 42,
                  color: "#1b4332"
                }}
              >
                {item.icon}
              </ListItemIcon>

              <ListItemText
                primary={item.label}
                sx={{
                  "& .MuiListItemText-primary": {
                    fontWeight: "medium",
                    color: "#1b4332"
                  }
                }}
              />

              <ChevronRightIcon
                sx={{
                  color: "text.secondary"
                }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Drawer>
  );
}